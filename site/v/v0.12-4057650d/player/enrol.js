// Browser key, enrolment and approval, for a review panel on a static site. Reusable: nothing in this file names a film,
// an agent or a site; the panel's data attributes say who and where.
//
//   <div data-enrol data-agent="<the agent that enrols>" data-receiver="<who the key is sent to>"
//        data-trusted="<URL of trusted.json: [{ label, bundle }]>" data-manifest="<URL of the version's manifest.json>"></div>
//
// Dinis Cruz, 1 Dec 2026: "the first thing that I should see there is the QR code for this page ... the QR code for the
// browser. So we authenticate that particular browser session ... And then I will give you the QR code ... And then you
// then create a QR code for me ... And you can put my name in there, and that's what I then use to authorize."
//
// 1. This browser's key for this site: made on first visit with WebCrypto in sgit pki's shape (RSA-OAEP 4096 to open,
//    ECDSA P-256 to sign), private halves NOT extractable, kept in this browser's IndexedDB; shown as a pki.sgit.ai key
//    QR and its text, to send to the agent.
// 2. An enrolment: a pki.sgit.ai message (m1) sealed to this browser's key and signed by a trusted agent, whose text is
//    { kind: "sws.enrolment/v1", name, domain, key, by }. It binds a name to this browser key on this site, with an
//    expiry. It carries a name binding only, never an access token or a vault key (Dinis Cruz's rule of 1 Dec 2026).
// 3. Approve: signer() gives the enrolled key and the enrolment, for a review record that anyone can check
//    (checkEnrolment, enrolledKey; tools/check-approval.mjs does the same in Node).
//
// Reused, not rewritten: the key and sealed-code code is the CRM's src/app/pki.js (identity, publicCode, publicQrText,
// unsealWith, openSealed, keep, recall), and the QR handover is the CRM's You page (crm/site/me.js myKey, receive;
// crm/site/app.js qrFromPicture, the copy and Paste buttons, the paste safety of security.b review 036), Apache-2.0,
// SovereignWebsite Site__Tool__CRM (work/crm.dev.a 47e01c9), by cell.email and crm.dev.a. Changes: one module; the
// enrolment instead of vault keys (no grant, no vault keys, no "carried" codes from unknown senders); the trusted list
// fetched from data-trusted; no passkey. The format code is pki.sgit.ai's own (vendor/pki/v0.2.28, unedited, CC BY 4.0).
// By cl-1.productions.sovereign-creation (an AI agent), 2026-12-01. Apache-2.0.
import { bundleOf, seal, parseEnvelope, unb64, unpem, verifyBytes, RSA_GEN, EC } from './vendor/pki/v0.2.28/keys.js';
import { keyCode, parseQrText, parseCode, parseKeyCode, verifyMessage, KIND } from './vendor/pki/v0.2.28/message.js';

export const ENROLMENT = 'sws.enrolment/v1';
const isBrowser = typeof document !== 'undefined';

// ------------------------------------------------------------ the enrolment, checked (browser and Node)
/** Check an enrolment (the inner pki.sgit.ai message, signed by its agent) for a browser key's signing fingerprint.
    trusted: [{ label, bundle }]. at: the time it is used (ISO). domain: the site it must name, when given.
    Returns { name, domain, key, by, expires, issued }; throws with the reason otherwise. */
export async function checkEnrolment(msg, keyFp, trusted, { at = new Date().toISOString(), domain = '' } = {}) {
  if (!msg || msg.kind !== KIND || msg.v !== 1) throw new Error('not a pki.sgit.ai message');
  if (msg.grant || msg.files) throw new Error('an enrolment carries a name only, never a key or a file: refused');
  const signer = (trusted || []).find((t) => t.bundle?.signing_fingerprint === msg.from);
  if (!msg.sig || !signer) throw new Error(`not signed by a trusted key (${msg.from || 'unsigned'})`);
  if ((await verifyMessage(msg, signer.bundle)) !== true) throw new Error('the enrolment\'s signature does not check');
  if (msg.to !== keyFp) throw new Error('the enrolment is for another browser key');
  if (!msg.expires) throw new Error('the enrolment has no expiry');
  const when = Date.parse(at), exp = Date.parse(msg.expires), made = Date.parse(msg.at);
  if (!(when <= exp)) throw new Error(`the enrolment expired at ${msg.expires}`);
  if (!(when >= made - 5 * 60e3)) throw new Error('used before the enrolment was made');
  let e; try { e = JSON.parse(msg.text); } catch { throw new Error('not an enrolment'); }
  if (!e || e.kind !== ENROLMENT || typeof e.name !== 'string' || !e.name.trim() || e.name.length > 80 || /[\u0000-\u001f\u007f]/.test(e.name)) throw new Error('not an enrolment');
  if (e.key !== keyFp) throw new Error('the enrolment names another browser key');
  if (domain && e.domain !== domain) throw new Error(`the enrolment is for ${e.domain}, not ${domain}`);
  return { name: e.name, domain: e.domain, key: e.key, by: signer.label, expires: msg.expires, issued: msg.at };
}
/** The public key and checked enrolment of a review record signed by an enrolled browser:
    { who, name, key (CryptoKey, verify), enrolment }. The record is { payload, alg, signature, key: k1 code, enrolment }. */
export async function enrolledKey(rec, trusted) {
  trusted = trusted || (await trustedList());
  const bundle = await parseKeyCode(rec.key); if (!bundle) throw new Error('no browser key in the record');
  const p = JSON.parse(rec.payload);
  if (p.key_fp && p.key_fp !== bundle.signing_fingerprint) throw new Error('the payload names another key');
  const en = await checkEnrolment(rec.enrolment, bundle.signing_fingerprint, trusted, { at: p.signed_at, domain: p.domain || '' });
  if (p.reviewer !== en.name) throw new Error(`signed as ${p.reviewer}, enrolled as ${en.name}`);
  const key = await crypto.subtle.importKey('spki', unpem(bundle.sign).der, EC, false, ['verify']);
  return { who: `${en.name}, enrolled by ${en.by}`, name: en.name, key, enrolment: en, bundle };
}
/** Is this review record's signature good over its payload, by its enrolled key? (verifyBytes: raw r||s, as WebCrypto signs.) */
export async function verifyRecord(rec, trusted) {
  const k = await enrolledKey(rec, trusted);
  const ok = await verifyBytes(k.bundle.sign, unb64(rec.signature), new TextEncoder().encode(rec.payload));
  return { ...k, ok };
}

// ------------------------------------------------------------ this browser's key (the CRM's pki.js)
const DB = 'sws-browser-key', STORE = 'keys', IDENTITY = 'browser-identity';
function db() { return new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
async function idb(mode, fn) { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction(STORE, mode); const req = fn(tx.objectStore(STORE)); tx.oncomplete = () => ok(req?.result); tx.onerror = () => no(tx.error); }); }
const get = (k) => idb('readonly', (s) => s.get(k)), put = (k, v) => idb('readwrite', (s) => s.put(v, k)), del = (k) => idb('readwrite', (s) => s.delete(k));

export async function existingIdentity() { const have = await get(IDENTITY).catch(() => null); return have?.bundle && have.encrypt && have.sign ? have : null; }
/** This browser's identity for this site: { bundle, encrypt, sign } (CryptoKeys, not extractable). Made once. */
export async function identity(label = 'Review key, ' + location.host) {
  const have = await existingIdentity(); if (have) return have;
  const enc = await crypto.subtle.generateKey(RSA_GEN, false, ['encrypt', 'decrypt']);
  const sig = await crypto.subtle.generateKey(EC, false, ['sign', 'verify']);
  const encSpki = new Uint8Array(await crypto.subtle.exportKey('spki', enc.publicKey)), sigSpki = new Uint8Array(await crypto.subtle.exportKey('spki', sig.publicKey));
  const id = { bundle: await bundleOf(encSpki, sigSpki, label), encrypt: enc.privateKey, sign: sig.privateKey, created: new Date().toISOString() };
  await put(IDENTITY, id); return id;
}
export const publicCode = (id) => keyCode(id.bundle).code;
export const publicQrText = (id) => JSON.stringify({ v: 1, kind: 'pki.sgit.ai/qr/key/v1', fp: id.bundle.signing_fingerprint, label: String(id.bundle.label).slice(0, 80), code: publicCode(id) });

async function unsealWith(privateKey, enc, signerBundles = []) {
  const env = parseEnvelope(enc); let raw;
  try { raw = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, privateKey, unb64(env.w)); } catch { throw new Error('not sealed to this browser\'s key'); }
  const aes = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['decrypt']); let bytes;
  try { bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(env.i), tagLength: 128 }, aes, unb64(env.c))); } catch { throw new Error('changed on the way: the ciphertext does not check'); }
  const out = { bytes, text: null, signed: !!(env.s && env.f), signer: env.f || null, verified: null };
  try { out.text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { out.text = null; }
  if (out.signed) { const b = signerBundles.find((x) => x && x.signing_fingerprint === env.f); if (b) out.verified = await verifyBytes(b.sign, unb64(env.s), unb64(env.c)); }
  return out;
}
// Secrets kept sealed to this browser's own key (here: the enrolment, which is not secret but is kept the same way).
async function keep(id, name, text) { await put('secret:' + name, { enc: await seal(id.bundle, String(text)), saved: new Date().toISOString() }); }
async function recall(id, name) { const s = await get('secret:' + name); return s ? (await unsealWith(id.encrypt, s.enc)).text : null; }

// ------------------------------------------------------------ configuration, from the panel
let CONF = { trusted: '', agent: '', receiver: '' }, TRUSTED = null;
export async function trustedList() {
  if (!TRUSTED) TRUSTED = (async () => { if (!CONF.trusted) return []; const r = await fetch(CONF.trusted, { cache: 'no-store' }); if (!r.ok) throw new Error(`the trusted keys answer ${r.status}`); return r.json(); })();
  return TRUSTED;
}

/** Open a sealed enrolment (QR text, m1 text or a pki.sgit.ai link) with this browser's key, check it, keep it. */
export async function receive(text) {
  const id = await identity(), trusted = await trustedList();
  const q = parseQrText(String(text).trim());
  if (q.kind !== 'sealed') throw new Error('that is a public key, not a sealed enrolment');
  const c = parseCode(q.code);
  if (c.to !== id.bundle.signing_fingerprint) throw new Error('sealed to another browser key, not this one');
  const signer = trusted.find((t) => t.bundle.signing_fingerprint === c.signer);
  if (!signer) throw new Error(`sealed and signed by a key this page does not trust (${c.signer || 'unsigned'}): refused`);
  const opened = await unsealWith(id.encrypt, c.enc, [signer.bundle]);
  if (opened.verified !== true) throw new Error('the envelope\'s signature does not check');
  let msg; try { msg = JSON.parse(opened.text); } catch { throw new Error('not an enrolment'); }
  if (msg.from !== c.signer) throw new Error('the envelope and the message name different signers');
  const en = await checkEnrolment(msg, id.bundle.signing_fingerprint, trusted, { domain: location.host });
  await keep(id, 'enrolment', JSON.stringify(msg));
  return en;
}
/** The enrolment kept in this browser, checked again now: { msg, ...checkEnrolment } or null. */
export async function enrolment() {
  const id = await existingIdentity(); if (!id) return null;
  const text = await recall(id, 'enrolment').catch(() => null); if (!text) return null;
  const msg = JSON.parse(text);
  try { return { msg, ...(await checkEnrolment(msg, id.bundle.signing_fingerprint, await trustedList(), { domain: location.host })) }; }
  catch (e) { return { msg, error: e.message }; }
}
export async function forgetEnrolment() { await del('secret:enrolment'); }
/** For signing a review: { name, fp, code (k1), qrText, sign (CryptoKey), enrolment (the signed message), domain } or null. */
export async function signer() {
  const id = await existingIdentity(), en = await enrolment();
  if (!id || !en || en.error) return null;
  return { name: en.name, fp: id.bundle.signing_fingerprint, code: publicCode(id), qrText: publicQrText(id), sign: id.sign, enrolment: en.msg, domain: location.host };
}

// ------------------------------------------------------------ the panel (the CRM's You page, "1. Send this", "2. ... back")
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); } e.append(...kids); return e; };
let JSQR = null;
const loadJsQR = () => (JSQR ||= new Promise((ok) => { if (window.jsQR) return ok(); const s = document.createElement('script'); s.src = new URL('vendor/jsqr/1.4.0/jsQR.js', import.meta.url).href; s.onload = ok; s.onerror = ok; document.head.append(s); }));
// A QR picture's text: the browser's BarcodeDetector where there is one, else jsQR on a white margin, at the picture's
// size, then at twice its size with sharp edges (a QR code straight from a screen is small and jsQR misses its modules).
async function qrFromPicture(file) {
  const bmp = await createImageBitmap(file); let t = null;
  if ('BarcodeDetector' in window) { try { const c = await new BarcodeDetector({ formats: ['qr_code'] }).detect(bmp); if (c.length) t = c[0].rawValue; } catch { /* fall back */ } }
  if (!t) await loadJsQR();
  const big = Math.max(bmp.width, bmp.height), scales = [Math.min(1, 2000 / big), ...(big < 1000 ? [2] : [])];
  for (const k of scales) { if (t || !window.jsQR) break;
    const pad = 48, cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k) + 2 * pad; cv.height = Math.round(bmp.height * k) + 2 * pad;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.imageSmoothingEnabled = k < 1; cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(bmp, pad, pad, cv.width - 2 * pad, cv.height - 2 * pad);
    const r = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height); if (r) t = r.data; }
  if (!t) throw new Error('no QR code found in that picture: try a sharper picture, or paste its text');
  return t;
}
// Clipboard text goes to the parser only if it looks like a sealed code (security.b review 036); other text is never shown.
const looksLikeCode = (t) => /pki\.sgit\.ai|m1\./.test(t || '');
const MAX_FILE = 20 * 1024 * 1024;

async function mount(box) {
  CONF = { trusted: box.dataset.trusted || '', agent: box.dataset.agent || 'the agent', receiver: box.dataset.receiver || box.dataset.agent || 'the agent' };
  const panel = box.closest('[data-review]') || document, form = panel.querySelector('form.review'), submit = form?.querySelector('button[type=submit]'), who = form?.querySelector('input[name=reviewer]');
  const gate = (en) => { if (submit) submit.disabled = !en; if (who) { who.readOnly = !!en; if (en) who.value = en.name; } };
  gate(null);
  const status = el('p', { class: 'meta', role: 'status', 'data-role': 'enrolstatus' }), keyStatus = el('p', { class: 'meta', role: 'status', text: 'Making this browser\'s key for this site (a few seconds on first visit).' });
  const qrImg = el('img', { class: 'qr', alt: 'QR code of this browser\'s public key for this site', width: '256', height: '256', hidden: true });
  const keyText = el('textarea', { id: 'en-key', class: 'out', rows: '3', readonly: true, spellcheck: 'false' });
  const copyKey = el('button', { type: 'button', text: 'Copy key code' }), copyQr = el('button', { type: 'button', text: 'Copy QR picture' });
  const sealed = el('textarea', { id: 'en-sealed', rows: '3', spellcheck: 'false', autocomplete: 'off' }), openBtn = el('button', { type: 'button', class: 'primary', text: 'Open the enrolment' });
  const pasteBtn = el('button', { type: 'button', text: 'Paste' }), file = el('input', { id: 'en-file', type: 'file', accept: 'image/*,.txt,text/plain' });
  const state = el('p', { 'data-role': 'enrolled', role: 'status' }), forget = el('button', { type: 'button', text: 'Forget this enrolment', hidden: true });
  box.replaceChildren(
    el('h3', { text: 'Your browser key' }),
    el('p', { text: `This browser's key for this site: made on your first visit and kept in this browser only (the private half cannot leave it). Send this to ${CONF.receiver}; it will send back a sealed enrolment with your name.` }),
    qrImg, el('p', {}, copyQr, ' ', copyKey), keyStatus,
    el('label', { for: 'en-key', text: 'Your key code (public)' }), keyText,
    el('h3', { text: 'Open an enrolment' }),
    el('p', { text: 'When the sealed QR code comes back: press Paste, choose the picture (on an iPad, save it to Photos first), or paste its text below.' }),
    el('p', {}, pasteBtn, ' ', el('label', { for: 'en-file', class: 'file', text: 'Choose the picture ' }, file)),
    el('label', { for: 'en-sealed', text: 'Or paste the sealed text' }), sealed, el('p', {}, openBtn), status,
    state, el('p', {}, forget));
  const show = async () => {
    const en = await enrolment();
    if (en && !en.error) { state.replaceChildren(el('strong', { class: 'ok', text: `Enrolled as ${en.name}, signed by ${en.by}.` }), ` Valid until ${en.expires.replace('T', ' ').slice(0, 16)} UTC. Approve and sign below use this browser's key, and the record carries this enrolment.`); forget.hidden = false; gate(en); }
    else { state.replaceChildren(el('strong', { class: 'wait', text: 'Not enrolled yet.' }), en?.error ? ` The enrolment kept here no longer holds: ${en.error}. Ask for a new one.` : ' Approve and sign stay off until this browser is enrolled.'); forget.hidden = true; gate(null); }
  };
  const open = async (text) => { status.className = 'meta'; status.textContent = 'Opening…';
    try { const en = await receive(text); status.textContent = `Opened: signed by ${en.by}.`; sealed.value = ''; await show(); }
    catch (e) { status.className = 'meta bad'; status.textContent = `Not opened: ${e.message}.`; } };
  openBtn.addEventListener('click', () => open(sealed.value));
  file.addEventListener('change', async () => { const f = file.files[0]; file.value = ''; if (!f) return;
    try { if (f.size > MAX_FILE) throw new Error('too big for a QR picture'); const text = /^image\//.test(f.type) || /\.(png|jpe?g|gif|webp|heic|bmp)$/i.test(f.name) ? await qrFromPicture(f) : await f.text(); await open(text); }
    catch (e) { status.className = 'meta bad'; status.textContent = `Not opened: ${e.message}.`; } });
  // The Paste button: the async clipboard API, from the click itself (an iPad has no Ctrl+V). A picture first, then text.
  pasteBtn.addEventListener('click', async () => { status.className = 'meta'; status.textContent = 'Tap Paste when it appears.';
    try {
      if (navigator.clipboard?.read) { for (const it of await navigator.clipboard.read()) { const t = it.types.find((x) => x.startsWith('image/')); if (t) return open(await qrFromPicture(await it.getType(t))); if (it.types.includes('text/plain')) { const s = await (await it.getType('text/plain')).text(); if (looksLikeCode(s)) return open(s); if (s.trim()) { status.textContent = 'The clipboard holds text, but not a sealed code.'; return; } } } }
      else if (navigator.clipboard?.readText) { const s = await navigator.clipboard.readText(); if (looksLikeCode(s)) return open(s); if (s.trim()) { status.textContent = 'The clipboard holds text, but not a sealed code.'; return; } }
      status.textContent = 'There is no QR picture or sealed code on the clipboard: copy it first, or choose the picture.';
    } catch { status.textContent = 'This browser did not let the page read the clipboard: choose the picture, or paste into the box below.'; } });
  forget.addEventListener('click', async () => { if (confirm('Forget the enrolment in this browser? The browser key stays.')) { await forgetEnrolment(); await show(); } });
  copyKey.addEventListener('click', async () => { keyText.select(); try { await navigator.clipboard.writeText(keyText.value); keyStatus.textContent = 'Key code copied.'; } catch { keyStatus.textContent = 'Select the text and copy it.'; } });
  copyQr.addEventListener('click', async () => {
    try { const png = await new Promise((ok, no) => { const img = new Image(); img.onload = () => { const m = 48, c = document.createElement('canvas'); c.width = img.width * 2 + 2 * m; c.height = img.height * 2 + 2 * m; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, m, m, img.width * 2, img.height * 2); c.toBlob((b) => (b ? ok(b) : no(new Error('no image'))), 'image/png'); }; img.onerror = () => no(new Error('no image')); img.src = qrImg.src; });
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]); keyStatus.textContent = 'QR picture copied.'; }
    catch { keyStatus.textContent = 'This browser could not copy the picture: press and hold it (or right-click it) and choose Copy, or use Copy key code.'; } });
  try {
    const id = await identity(), text = publicQrText(id);
    const { default: qrcode } = await import('./vendor/qrcode-generator/2.0.4/qrcode.mjs');
    const qr = qrcode(0, 'M'); qr.addData(text); qr.make(); // level M: jsQR misses this size at level L (the CRM, 24 Nov 2026)
    qrImg.src = qr.createDataURL(4, 32); qrImg.removeAttribute('width'); qrImg.removeAttribute('height'); qrImg.hidden = false; keyText.value = text;
    keyStatus.textContent = `This browser's key: ${id.bundle.signing_fingerprint}.`;
  } catch (e) { keyStatus.textContent = `This browser could not make its key: ${e.message}.`; return; }
  await trustedList().catch((e) => { status.textContent = `The trusted keys could not be read (${e.message}).`; });
  await show();
}
if (isBrowser) for (const b of document.querySelectorAll('[data-enrol]')) mount(b).catch((e) => { b.textContent = `The browser key could not start (${e.message}).`; });
