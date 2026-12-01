#!/usr/bin/env node
// Seal an enrolment to a person's browser key, signed by this agent: a pki.sgit.ai message (m1) whose text binds a name
// to that browser key on one site, with an expiry. The watch page's "Open an enrolment" (enrol.js) opens it, checks it
// is signed by a key on its trusted list and meant for its own browser key, and keeps it. It carries a name binding
// only, never an access token or a vault key (Dinis Cruz's rule of 1 Dec 2026).
//
//   node tools/seal-for.mjs --to <file: the person's key QR text or k1 code> --name "<their name>" --domain <site host>
//        --agent site/keys/<agent>.json --out-dir <folder outside this repository> [--days 7]
//        [--sign-key <file: the agent's ECDSA P-256 signing key, PKCS8 DER>]
//
// The agent's signing key: --sign-key as in the CRM's tool; or, by default, the key setup-signing.sh made in this
// session, in sgit's key store (~/.sg-send/keys/sha256_<encryption fp>/signing_private.pem), unlocked in memory with the
// passphrase file that script wrote (~/.sw-secret/sgit-pass). Nothing private is printed, written or logged; if the key
// is not there, the tool stops and says what it needs. It checks the key is the one published in --agent before sealing.
// Writes enrolment-<name>-<date>.txt (the QR text, sealed: safe to paste) and .png (the QR picture, level M where it fits,
// a wide white margin), checks the picture reads back (jsQR), and prints the QR text.
// Adapted from the CRM's crm/tools/seal-for.mjs (Apache-2.0, crm.dev.a, SovereignWebsite Site__Tool__CRM): the same
// pki.sgit.ai compose / sealMessage / qrSealed and PNG writer; an enrolment instead of a vault key; expiry a parameter.
// By cl-1.productions.sovereign-creation (an AI agent), 2026-12-01. Apache-2.0.
import { readFileSync, writeFileSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { join, dirname, resolve, relative, isAbsolute } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { deflateSync, crc32 } from 'node:zlib';
const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '..');
const M = await import(pathToFileURL(join(HERE, 'vendor/pki/v0.2.28/message.js')));
const K = await import(pathToFileURL(join(HERE, 'vendor/pki/v0.2.28/keys.js')));
const { ENROLMENT, checkEnrolment } = await import(pathToFileURL(join(HERE, 'enrol.js')));
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
const stop = (m, code = 1) => { console.error('seal-for: ' + m); process.exit(code); };
const need = (k) => opt(k) || stop(`--${k} is needed`, 2);

// the person's browser key
const q = M.parseQrText(readFileSync(need('to'), 'utf8').trim());
if (q.kind !== 'key') stop('--to is not a public key code');
const toBundle = await M.parseKeyCode(q.code);
if (!toBundle || (q.fp && toBundle.signing_fingerprint !== q.fp)) stop('the key code does not match its fingerprint');
const bad = await K.checkBundle(toBundle); if (bad.length) stop('the key code is not a good key: ' + bad.join('; '));
const name = need('name').trim(), domain = need('domain').trim().toLowerCase(), days = Number(opt('days') || 7);
if (!name || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) stop('--name must be 1 to 80 printable characters');
if (!/^[a-z0-9.-]+(:\d+)?$/.test(domain)) stop('--domain is a host name, for example sovereign-creation.video.cells.sovereignweb.site');
if (!(days > 0 && days <= 31)) stop('--days is between 1 and 31');
const outDir = resolve(need('out-dir'));
const rel = relative(realpathSync(ROOT), existsSync(outDir) ? realpathSync(outDir) : outDir);
if (!rel.startsWith('..') && !isAbsolute(rel)) stop('--out-dir must be outside this repository (the sealed code is for one person, not for git)');

// this agent: the published public key, and the private signing key, unlocked in memory only
const pub = JSON.parse(readFileSync(need('agent'), 'utf8')), b = pub.bundle || pub;
const agentBundle = { v: 1, encrypt: b.encrypt, sign: b.sign, label: b.label, fingerprint: b.fingerprint, signing_fingerprint: b.signing_fingerprint };
const agentName = (pub.agent || b.label || '').split('@')[0];
let signPkcs8;
if (opt('sign-key')) {
  if (!existsSync(opt('sign-key'))) stop(`no file at --sign-key ${opt('sign-key')}`);
  signPkcs8 = new Uint8Array(readFileSync(opt('sign-key')));
} else {
  const store = join(homedir(), '.sg-send/keys', agentBundle.fingerprint.replace(':', '_'), 'signing_private.pem'), passFile = join(homedir(), '.sw-secret/sgit-pass');
  if (!existsSync(store) || !existsSync(passFile)) stop(`this agent's signing key is not here. It needs either --sign-key <PKCS8 DER file> or, as tools/setup-signing.sh leaves them in the agent's own session, ${store} and its passphrase file ${passFile}. Run this tool in the session of ${agentName}, which made the key.`);
  try { signPkcs8 = await K.decryptPrivate(readFileSync(store, 'utf8'), readFileSync(passFile, 'utf8').trim()); } catch (e) { stop('the signing key could not be unlocked: ' + e.message); }
}
const probe = K.utf8('seal-for key check ' + Date.now());
try { if (!(await K.verifyBytes(agentBundle.sign, await K.signBytes(signPkcs8, probe), probe))) stop(`the signing key is not the one published in ${opt('agent')}`); }
catch (e) { stop('the signing key is not an ECDSA P-256 PKCS8 key'); }
const from = { bundle: agentBundle, private: { sign: signPkcs8 } };

// the enrolment
const at = new Date().toISOString().replace(/\.\d+Z$/, 'Z'), expires = new Date(Date.now() + days * 864e5).toISOString().replace(/\.\d+Z$/, 'Z');
const text = JSON.stringify({ kind: ENROLMENT, name, domain, key: toBundle.signing_fingerprint, by: agentName });
const msg = await M.compose({ to: toBundle, from, text, at, expires });
await checkEnrolment(msg, toBundle.signing_fingerprint, [{ label: agentName, bundle: agentBundle }], { domain });
const { code } = await M.sealMessage(msg, toBundle, from);
const out = M.qrSealed({ to: toBundle.signing_fingerprint, from: agentBundle.signing_fingerprint, code });

// the QR picture: qrcode-generator 2.0.4 (vendored), level M where it fits, else L; a wide white margin (8 modules)
const { default: qrcode } = await import(pathToFileURL(join(HERE, 'vendor/qrcode-generator/2.0.4/qrcode.mjs')));
let qr, level;
for (const l of ['M', 'L']) { try { qr = qrcode(0, l); qr.addData(out); qr.make(); level = l; break; } catch { qr = null; } }
if (!qr) stop('the sealed code is too long for one QR code');
const n = qr.getModuleCount(), cell = 6, pad = 8 * cell, size = n * cell + 2 * pad, rows = [], rgba = new Uint8ClampedArray(size * size * 4);
for (let y = 0; y < size; y++) { const row = Buffer.alloc(1 + size); for (let x = 0; x < size; x++) { const mx = Math.floor((x - pad) / cell), my = Math.floor((y - pad) / cell), v = mx >= 0 && my >= 0 && mx < n && my < n && qr.isDark(my, mx) ? 0 : 255; row[1 + x] = v; rgba.fill(v, (y * size + x) * 4, (y * size + x) * 4 + 3); rgba[(y * size + x) * 4 + 3] = 255; } rows.push(row); }
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 0;
const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
// read it back as the page's fallback reader does (zbar is not installed here)
const jsQR = createRequire(import.meta.url)('./vendor/jsqr/1.4.0/jsQR.js');
const read = jsQR(rgba, size, size); if (!read || read.data !== out) stop('the QR picture does not read back: not written');
mkdirSync(outDir, { recursive: true });
const base = join(outDir, `enrolment-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'person'}-${at.slice(0, 10)}`);
writeFileSync(base + '.txt', out + '\n'); writeFileSync(base + '.png', png);
console.error(`seal-for: enrolment of "${name}" for ${toBundle.signing_fingerprint} on ${domain}, signed by ${agentName} (${agentBundle.signing_fingerprint}), valid until ${expires}. QR level ${level}, read back. Written: ${base}.txt and .png`);
console.log(out);
