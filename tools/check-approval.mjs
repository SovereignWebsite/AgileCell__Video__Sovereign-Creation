#!/usr/bin/env node
// Check a review record received from a watch page (enrol.js and review.js): the signature over its payload by the
// browser key in it, the enrolment that binds a name to that key (signed by a trusted agent, for this site, not expired
// when signed), and the version digest against the version's manifest.json and the files on disk.
//
//   node tools/check-approval.mjs <received.json> --production <id> --version <vN> --domain <site host>
//        [--manifest <path to the version's manifest.json>] [--keys site/keys] [--trusted <trusted.json>]
//
// <received.json> is what SG/Send delivered ({ kind: "review", record, public_key, ... }) or the record alone.
// The trusted agents are the keys in --keys (each site/keys/*.json with a bundle), or --trusted. Exit 0 only when every
// check passes; it prints each check and the decision. Reads public data only.
// By cl-1.productions.sovereign-creation (an AI agent), 2026-12-01. Apache-2.0.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '..');
const { verifyRecord } = await import(pathToFileURL(join(HERE, 'enrol.js')));
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
const stop = (m) => { console.error('check-approval: ' + m); process.exit(2); };
const file = args[0] && !args[0].startsWith('--') ? args[0] : stop('give the received file first');
const production = opt('production') || stop('--production is needed'), version = opt('version') || stop('--version is needed'), domain = opt('domain') || stop('--domain is needed');

export function trustedFromKeys(dir) {
  return readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'trusted.json').sort().map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')))
    .filter((k) => k.bundle && k.status !== 'retired').map((k) => ({ label: (k.agent || k.bundle.label).split('@')[0], bundle: { v: 1, encrypt: k.bundle.encrypt, sign: k.bundle.sign, label: k.bundle.label, fingerprint: k.bundle.fingerprint, signing_fingerprint: k.bundle.signing_fingerprint } }));
}
const trusted = opt('trusted') ? JSON.parse(readFileSync(opt('trusted'), 'utf8')) : trustedFromKeys(resolve(opt('keys') || join(ROOT, 'site/keys')));
const got = JSON.parse(readFileSync(file, 'utf8')), rec = got.record || got;
let fails = 0; const say = (ok, what) => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}`); };

let p = {}; try { p = JSON.parse(rec.payload); } catch { stop('the record has no readable payload'); }
// 1. signature and enrolment
try {
  const r = await verifyRecord(rec, trusted);
  say(r.ok, `signature over the payload by browser key ${r.bundle.signing_fingerprint}`);
  say(true, `enrolment: "${r.enrolment.name}" for that key on ${r.enrolment.domain}, signed by ${r.enrolment.by}, issued ${r.enrolment.issued}, valid until ${r.enrolment.expires} (signed at ${p.signed_at})`);
  say(r.enrolment.domain === domain, `the enrolment is for ${domain}`);
} catch (e) { say(false, `signature and enrolment: ${e.message}`); }
// 2. what it signs
say(p.type === 'review' && p.production === production && p.version === version, `a review of ${production} ${version} (it says ${p.production} ${p.version})`);
say(p.domain === domain, `signed on ${domain} (it says ${p.domain})`);
// 3. the version digest: the manifest's, and recomputed from the files on disk (Studio format: SHA-256 of '<sha256>  <path>\n')
const man = opt('manifest') || (() => { const v = join(ROOT, 'site/v'); const d = existsSync(v) ? readdirSync(v).filter((x) => x.startsWith(version + '-')) : []; return d.length === 1 ? join(v, d[0], 'live/manifest.json') : stop(`give --manifest (found ${d.length} built folders for ${version} in site/v)`); })();
const m = JSON.parse(readFileSync(man, 'utf8')), base = dirname(dirname(man)), sha = (b) => createHash('sha256').update(b).digest('hex');
say(m.production === production && m.version === version, `manifest ${man} is of ${production} ${version}`);
say(p.digest === m.digest, `the signed digest ${p.digest} is the manifest's`);
let lines = '', missing = [];
for (const f of m.files) { const fp = join(base, f.path); if (!existsSync(fp)) { missing.push(f.path); continue; } lines += `${sha(readFileSync(fp))}  ${f.path}\n`; }
say(!missing.length && sha(lines) === m.digest, missing.length ? `files missing on disk: ${missing.join(', ')}` : `the files on disk give the same digest (${m.files.length} files)`);
console.log(`\nDecision: ${p.decision} by ${p.reviewer}${(p.comments || []).length ? `; comments: ${p.comments.map((c) => (c.scene ? c.scene + ': ' : '') + c.text).join(' | ')}` : ''}`);
console.log(fails ? `NOT verified: ${fails} check(s) failed.` : `Verified: ${p.reviewer} ${p.decision === 'approve' ? 'approves' : 'signed'} exactly this version.`);
process.exit(fails ? 1 : 0);
