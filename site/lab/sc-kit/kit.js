// sc-kit: the film's shared object kit. Canvas 2D drawing functions for the objects every scene uses: the repository
// folder (the hero), an agent light, a key card, a browser page, a film frame, a commit chip and the approval gate.
// Every function draws onto a context a scene already owns, in design pixels (the scene sets the transform), is pure
// (same inputs, same pixels: texture comes from a seeded hash, never Math.random, Date or fetch) and takes an `alpha`.
// Colours are the binding palette of creative direction v0.2 (see film/design.md). Apache-2.0. By c.productions.

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
export const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
export const C = {
  ground: '#0f1e3d', panel: '#16294d', panelHi: '#1f3a6b', outline: '#3a4a6b', text: '#ffffff', sec: '#9aa7bd',
  mint: '#86c9a6', amber: '#ffc857', sky: '#8fb8ff', lilac: '#b9a7ff', rose: '#f2a0c0', sand: '#d9c7a0', teal: '#5fd0c5', cool: '#9db4d6',
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/** seed(str) -> a PRNG () => [0,1). xmur3 hash feeding mulberry32; the same string always gives the same sequence. */
export function seed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = (Math.imul(h ^ (h >>> 16), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** roundRect(ctx, x, y, w, h, r): a rounded rectangle path (does not fill or stroke). */
export function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function hexBits(fp) { // the hex digits of a fingerprint as an array of 0/1, 4 bits a digit
  const hex = String(fp).replace(/^sha256:/, '').replace(/[^0-9a-f]/gi, '').toLowerCase().padEnd(16, '0'), bits = [];
  for (const ch of hex) { const v = parseInt(ch, 16); bits.push((v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1); }
  return bits;
}
/** identicon(fp) -> 25 booleans, row-major 5x5, mirrored left to right; 15 free cells come from the fingerprint's hex bits. */
export function identicon(fp) {
  const b = hexBits(fp), out = new Array(25).fill(false);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const on = !!b[r * 3 + c]; out[r * 5 + c] = on; out[r * 5 + 4 - c] = on; }
  if (!out.some(Boolean)) out[12] = true;
  return out;
}
const shades = (fp) => { const b = hexBits(fp).slice(15), s = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) s[r * 5 + c] = s[r * 5 + 4 - c] = b[r * 3 + c] ? 1 : 0.62; return s; };

function poly(ctx, pts, rs) { // a closed polygon with rounded corners
  const n = pts.length, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], m0 = mid(pts[n - 1], pts[0]);
  ctx.beginPath(); ctx.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) { const p = pts[i], m = mid(p, pts[(i + 1) % n]); ctx.arcTo(p[0], p[1], m[0], m[1], Array.isArray(rs) ? rs[i] : rs); }
  ctx.closePath();
}
function fit(ctx, s, maxW) { // middle ellipsis to fit a width, in the font already set
  if (ctx.measureText(s).width <= maxW) return s;
  let a = Math.ceil(s.length / 2), b = Math.floor(s.length / 2);
  while (a + b > 2) { if (a > b) a--; else b--; const t = s.slice(0, a) + '…' + s.slice(s.length - b); if (ctx.measureText(t).width <= maxW) return t; }
  return s.slice(0, 1) + '…';
}
function text(ctx, s, x, y, size, col, o = {}) {
  ctx.font = `${o.w || 400} ${size}px ${o.mono ? MONO : FONT}`; ctx.textAlign = o.al || 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y);
}
function grain(ctx, key, x0, y0, w, h, a) { // seeded speckle grain under 4% (no line texture: it would moire in video); local coordinates, never shimmers
  const r = seed(key), m = Math.min(a, 0.035);
  for (let i = 0; i < Math.round(w * h / 380); i++) { const k = r(), v = r() < 0.5; ctx.fillStyle = v ? `rgba(255,255,255,${(m * (0.5 + 0.5 * k)).toFixed(3)})` : `rgba(6,12,28,${(m * (0.6 + 0.4 * k)).toFixed(3)})`; ctx.fillRect(Math.round(x0 + r() * w), Math.round(y0 + r() * h), r() < 0.5 ? 2 : 1, r() < 0.5 ? 2 : 1); }
}
function groundShadow(ctx, cx, cy, rx, ry, a) { // soft shape on the ground under an object
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx); g.addColorStop(0, `rgba(3,8,20,${a})`); g.addColorStop(0.55, `rgba(3,8,20,${a * 0.45})`); g.addColorStop(1, 'rgba(3,8,20,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------------------------------------------------------- folder
/** drawFolder(ctx, {x, y, w, h, label, sheets, open, signed, tone, alpha, detail, note, plate, lines, seal}): x, y = centre of the body; the
 *  lines (optional array of strings) are the first lines of the file, drawn 20 px mono on the front sheet (decorative texture).
 *  seal 'front' | 'tab' | 'both' ('front'): where the one circled mint tick goes when signed (the thin seam on the tab stays; 'tab' is the rosette).
 *  plate (optional, 24 px mono; no plate is drawn unless a string is given) is text on the front's label plate, e.g. '61 commits'. The tab (40 px) sits above it, so the whole object is w by h + 40. Use w >= 320 when it is the subject.
 *  tone: 'main' | 'copy' (cooler, translucent, outline white 60%, dashed along the tab only, same sheets and names)
 *  | 'nohome' (dashed outline throughout; `note` is an optional pill below). detail 'low' for small sizes (about 120 px):
 *  two sheets, no grain, no text. Light comes from the top left in every object: highlights on the top and left edges,
 *  shadows fall to the bottom right. Returns the bounds {left, right, top, bottom, tabRight}. */
export function drawFolder(ctx, o) {
  const { x, y, w, h, label = '', sheets = [], open = 0, signed = false, tone = 'main', alpha = 1, detail = 'full', note = '', plate = '', lines = [], seal = 'front' } = o, noPlate = !o.plate; // a plate appears only when a string is given
  const copy = tone === 'copy', nohome = tone === 'nohome', low = detail === 'low', op = clamp(open), fa = copy ? 0.9 : nohome ? 0.94 : 1, ffa = copy ? 1 : fa;
  const L = Math.round(x - w / 2), R = L + w, T = Math.round(y - h / 2), B = T + h, fs = 24, tabH = low ? clamp(Math.round(h * 0.15), 9, 14) : 40, bw = low ? 4 : 8;
  const inkA = copy ? 0.6 : 0.85, ink = copy ? 'rgba(255,255,255,0.6)' : nohome ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.85)';
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, (L + R) / 2 + w * 0.04, B + 10, w * 0.62, low ? 8 : 17, copy ? 0.4 : 0.6); if (!low) groundShadow(ctx, (L + R) / 2 + w * 0.03, B + 4, w * 0.5, 7, 0.5);

  // the tab: set in from the left, 45 degree shoulders, not centred
  ctx.font = `500 ${fs}px ${MONO}`; const tx0 = L + (low ? 8 : 18), maxTab = w - (tx0 - L) - 2 * tabH - 12;
  const tabW = low ? Math.round(w * 0.34) : Math.round(Math.max(96, ctx.measureText(label).width + 40 + (signed ? 10 : 0))); // the tab grows to fit its label: no ellipsis
  const shown = label, tabR = tx0 + tabH + tabW;
  const backPts = [[L, B], [L, T], [tx0, T], [tx0 + tabH, T - tabH], [tabR, T - tabH], [tabR + tabH, T], [R, T], [R, B]], backR = low ? [6, 6, 3, 3, 3, 3, 6, 6] : [12, 12, 6, 7, 7, 6, 12, 12];

  // ---- back panel (6 to 10 px wider than the front on each side)
  const gb = ctx.createLinearGradient(0, T - tabH, 0, B);
  if (copy) { gb.addColorStop(0, '#2a4a72'); gb.addColorStop(0.35, '#1a3050'); gb.addColorStop(1, '#122340'); } else { gb.addColorStop(0, '#244579'); gb.addColorStop(0.3, '#18305a'); gb.addColorStop(1, '#10203f'); }
  poly(ctx, backPts, backR); ctx.save(); ctx.globalAlpha *= fa; ctx.fillStyle = gb; ctx.fill(); ctx.restore();
  ctx.save(); poly(ctx, backPts, backR); ctx.clip();
  if (!low) grain(ctx, 'back' + tone, L, T - tabH, w, h + tabH, 0.026);
  const pocket = ctx.createLinearGradient(0, T, 0, T + h * 0.35); pocket.addColorStop(0, 'rgba(4,10,26,0.5)'); pocket.addColorStop(1, 'rgba(4,10,26,0.12)');
  ctx.fillStyle = pocket; roundRect(ctx, L + bw - 1, T + 3, w - 2 * bw + 2, h - 3, 6); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.34)'; ctx.lineWidth = 1; ctx.beginPath(); // 1 px highlight on the top edges, then the left edge (light from the top left)
  ctx.moveTo(tx0 + tabH + 6, T - tabH + 3.5); ctx.lineTo(tabR - 5, T - tabH + 3.5); ctx.moveTo(tabR + tabH + 8, T + 3.5); ctx.lineTo(R - 12, T + 3.5); ctx.moveTo(L + 12, T + 3.5); ctx.lineTo(tx0 - 4, T + 3.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.moveTo(L + 3.5, T + 14); ctx.lineTo(L + 3.5, B - 14); ctx.stroke();
  if (low) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; roundRect(ctx, tx0 + tabH + 4, T - tabH / 2 - 1.5, tabW * 0.6, 3, 1.5); ctx.fill(); }
  else text(ctx, shown, tx0 + tabH / 2 + 12, T - tabH / 2 + 1, fs, 'rgba(255,255,255,0.92)', { mono: 1, w: 500 });

  // ---- the sheets: rotated -2 to +1.5 degrees, different heights; texture lines (decorative), the front sheet names itself
  const n = low ? 2 : clamp(sheets.length || 3, 2, 4), rng = seed('sheets' + sheets.join('|')), frontTop = Math.round(T + h * (0.36 + 0.27 * op)), nl = low ? 0 : Math.min(3, lines.length);
  const lastTop = Math.max(T + 14, frontTop - (low ? 14 : 40 + 24 * nl));
  const paper = (cx, top, sw, rot, name, k) => {
    const sh = h + 40, r = seed('p' + k + sheets.join('|'));
    ctx.save(); ctx.translate(cx, top); ctx.rotate(rot);
    ctx.shadowColor = 'rgba(4,10,26,0.5)'; ctx.shadowBlur = low ? 0 : 6; ctx.shadowOffsetX = low ? 0 : 2; ctx.shadowOffsetY = 1;
    const g = ctx.createLinearGradient(0, 0, 0, sh); g.addColorStop(0, copy ? '#dde4f0' : '#e6ebf4'); g.addColorStop(1, copy ? '#bcc8dc' : '#c4cfe2'); // paper token: never brighter than #e6ebf4
    roundRect(ctx, -sw / 2, 0, sw, sh, 3); ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(15,30,61,0.45)'; ctx.lineWidth = 1; roundRect(ctx, -sw / 2 + 0.5, 0.5, sw - 1, sh, 3); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-sw / 2 + 3, 1, sw - 6, 1);
    let ty = low ? 4 : 6;
    if (name) { text(ctx, fit(ctx, name, sw - 24), -sw / 2 + 12, ty + 13, 24, '#16294d', { mono: 1, w: 600 }); ty += 32; ctx.font = `600 24px ${MONO}`;
      if (nl) { ctx.save(); roundRect(ctx, -sw / 2, 0, sw, sh, 3); ctx.clip(); ctx.font = `400 20px ${MONO}`; lines.slice(0, nl).forEach((ln, li) => { while (ctx.measureText(ln).width > sw - 26 && ln.length) { const c = Math.max(ln.lastIndexOf(' '), ln.lastIndexOf('"'), ln.lastIndexOf(':'), ln.lastIndexOf(',')); ln = c > 0 ? ln.slice(0, c).trimEnd() : ''; } text(ctx, ln, -sw / 2 + 12, ty + 10 + li * 24, 20, 'rgba(22,41,77,0.62)', { mono: 1 }); }); /* cut on whole tokens, never mid-word */ ctx.restore(); ty += nl * 24 + 4; } } // decorative: the file's first lines
    else { ctx.fillStyle = 'rgba(22,41,77,0.5)'; roundRect(ctx, -sw / 2 + 11, ty + 1, sw * (0.2 + 0.16 * r()), low ? 3 : 5, 2); ctx.fill(); ty += low ? 8 : 15; } // decorative: stands for a file name
    if (!low) for (let i = 0; i < 9; i++) { const lw = (sw - 22) * (i % 4 === 3 ? 0.4 + 0.2 * r() : 0.62 + 0.38 * r()); ctx.fillStyle = 'rgba(22,41,77,0.3)'; roundRect(ctx, -sw / 2 + 11, ty + i * 9.5, lw, 3.4, 1.7); ctx.fill(); }
    else for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(22,41,77,0.32)'; ctx.fillRect(-sw / 2 + 6, ty + i * 6, (sw - 12) * (0.6 + 0.4 * r()), 2); }
    ctx.restore();
  };
  ctx.save(); poly(ctx, backPts, backR); ctx.clip();
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0, sw = w * (0.76 + 0.06 * rng()), cx = (L + R) / 2 + (rng() - 0.5) * w * 0.06;
    paper(cx, Math.round(T + 6 + (lastTop - T - 6) * u + (rng() - 0.5) * 6 - (i === 0 ? op * h * 0.03 : 0)), sw, -0.035 + rng() * 0.061, i === n - 1 && !low ? sheets[0] || '' : '', i + 1);
  }
  ctx.restore();
  const ao = ctx.createLinearGradient(0, frontTop - 18, 0, frontTop); ao.addColorStop(0, 'rgba(4,10,26,0)'); ao.addColorStop(1, 'rgba(4,10,26,0.5)');
  ctx.fillStyle = ao; ctx.fillRect(L + bw, frontTop - 18, w - 2 * bw, 18);

  // ---- front panel: lowered and widened as it tilts open
  const fx = Math.round(10 * op), fL = L + bw, fR = R - bw, frontPts = [[fL - fx, frontTop], [fR + fx, frontTop], [fR, B], [fL, B]], frontR = low ? 5 : 12;
  const gf = ctx.createLinearGradient(0, frontTop, 0, B);
  if (copy) { gf.addColorStop(0, '#2c4f7a'); gf.addColorStop(1, '#162a49'); } else { gf.addColorStop(0, '#244680'); gf.addColorStop(0.5, '#1c3868'); gf.addColorStop(1, '#182e58'); } // a touch lighter and cooler than the back
  poly(ctx, frontPts, frontR); ctx.save(); ctx.globalAlpha *= ffa; ctx.fillStyle = gf; ctx.fill(); ctx.restore();
  ctx.save(); poly(ctx, frontPts, frontR); ctx.clip();
  if (!low) grain(ctx, 'front' + tone, fL - fx, frontTop, fR - fL + 2 * fx, B - frontTop, 0.026);
  const inner = ctx.createLinearGradient(0, B - 26, 0, B); inner.addColorStop(0, 'rgba(4,10,26,0)'); inner.addColorStop(1, 'rgba(4,10,26,0.42)'); ctx.fillStyle = inner; ctx.fillRect(fL - fx, B - 26, fR - fL + 2 * fx, 26);
  const sideR = ctx.createLinearGradient(fR, 0, fR - 26, 0); sideR.addColorStop(0, 'rgba(4,10,26,0.3)'); sideR.addColorStop(1, 'rgba(4,10,26,0)'); ctx.fillStyle = sideR; ctx.fillRect(fR - 26, frontTop, 26 + fx, B - frontTop);
  const sideL = ctx.createLinearGradient(fL, 0, fL + 14, 0); sideL.addColorStop(0, 'rgba(255,255,255,0.07)'); sideL.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sideL; ctx.fillRect(fL - fx, frontTop, 14 + fx, B - frontTop);
  const fh = B - frontTop;
  if (low && signed && seal !== 'tab') { const sr = clamp(Math.round(w * 0.06), 6, 9), sx = fR - sr - 6, sy = B - sr - 6; ctx.fillStyle = 'rgba(134,201,166,0.2)'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(sx, sy, sr - 0.5, 0, 7); ctx.stroke(); ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - sr * 0.4, sy + 0.5); ctx.lineTo(sx - sr * 0.1, sy + sr * 0.35); ctx.lineTo(sx + sr * 0.45, sy - sr * 0.3); ctx.stroke(); }
  if (!low && fh > 60) { // quiet front detail: a second highlight band, a stitched seam, a plate (text if `plate` is given)
    const band = ctx.createLinearGradient(0, frontTop + 14, 0, frontTop + 44); band.addColorStop(0, 'rgba(255,255,255,0)'); band.addColorStop(0.45, 'rgba(255,255,255,0.055)'); band.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = band; ctx.fillRect(fL - fx, frontTop + 14, fR - fL + 2 * fx, 30);
    ctx.strokeStyle = 'rgba(4,10,26,0.35)'; ctx.lineWidth = 1; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(fL + 16, frontTop + 14.5); ctx.lineTo(fR - 16, frontTop + 14.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.24)'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(fL + 16, frontTop + 13.5); ctx.lineTo(fR - 16, frontTop + 13.5); ctx.stroke(); ctx.setLineDash([]);
    const cr = frontTop + Math.round(fh * 0.34); const cg = ctx.createLinearGradient(0, cr - 6, 0, cr + 14); cg.addColorStop(0, 'rgba(255,255,255,0)'); cg.addColorStop(0.3, 'rgba(255,255,255,0.1)'); cg.addColorStop(0.36, 'rgba(4,10,26,0.2)'); cg.addColorStop(1, 'rgba(4,10,26,0)'); ctx.fillStyle = cg; ctx.fillRect(fL - fx, cr - 6, fR - fL + 2 * fx, 20); // crease across the top third
    const has = !!plate; ctx.font = `500 24px ${MONO}`;
    if (!noPlate) { const ph = has ? 46 : clamp(Math.round(fh * 0.12), 16, 22), pw = has ? Math.round(ctx.measureText(plate).width + 40) : Math.round(w * 0.15), px = fL + 22, py = B - ph - 22;
    ctx.fillStyle = 'rgba(4,10,26,0.3)'; roundRect(ctx, px, py, pw, ph, has ? 7 : 4); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; roundRect(ctx, px + 0.5, py + 0.5, pw - 1, ph - 1, has ? 7 : 4); ctx.stroke();
    if (has) text(ctx, plate, px + 20, py + ph / 2 + 1, 24, 'rgba(255,255,255,0.85)', { mono: 1, w: 500 });
    else for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(px + 8, py + 4 + i * Math.max(4, (ph - 8) / 3), pw * (i === 2 ? 0.4 : 0.7), 2); ctx.fillStyle = 'rgba(4,10,26,0.3)'; ctx.fillRect(px + 8, py + 6 + i * Math.max(4, (ph - 8) / 3), pw * (i === 2 ? 0.4 : 0.7), 1); } // decorative texture
    }
    if (signed && seal !== 'tab') { const sx = fR - 40, sy = B - 42; ctx.fillStyle = 'rgba(134,201,166,0.16)'; ctx.beginPath(); ctx.arc(sx, sy, 14, 0, 7); ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(sx, sy, 13, 0, 7); ctx.stroke(); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(sx - 5, sy + 0.5); ctx.lineTo(sx - 1.5, sy + 4.5); ctx.lineTo(sx + 5.5, sy - 4); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(4,10,26,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fL + 14, B - 9.5); ctx.lineTo(fR - 14, B - 9.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.moveTo(fL + 14, B - 8.5); ctx.lineTo(fR - 14, B - 8.5); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fL - fx + 13, frontTop + 3.5); ctx.lineTo(fR + fx - 13, frontTop + 3.5); ctx.stroke();

  // ---- outlines: the dominant edge, 2 px
  ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.lineJoin = 'round';
  const stroke = (path, dash) => { ctx.setLineDash(dash || []); path(); ctx.stroke(); ctx.setLineDash([]); };
  const backP = () => poly(ctx, backPts, backR), frontP = () => poly(ctx, frontPts, frontR);
  if (nohome) { stroke(backP, [11, 7]); stroke(frontP, [11, 7]); }
  else if (copy) { // dashed along the tab only
    ctx.save(); ctx.beginPath(); ctx.rect(L - 10, T - tabH - 10, w + 20, h + tabH + 20); ctx.rect(L - 10, T, w + 20, h + 20); ctx.clip();
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(L - 10, T + 1, w + 20, h + 20); ctx.clip(); stroke(backP); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(L - 10, T - tabH - 10, w + 20, tabH + 10); ctx.clip(); stroke(backP, [9, 6]); ctx.restore();
    stroke(frontP);
  } else { stroke(backP); stroke(frontP); }
  if (nohome && note) { ctx.font = `500 24px ${MONO}`; const nw = ctx.measureText(note).width + 28, nx = Math.round((L + R) / 2 - nw / 2), ny = B + 30; roundRect(ctx, nx, ny, nw, 38, 19); ctx.fillStyle = 'rgba(8,16,36,0.92)'; ctx.fill(); ctx.strokeStyle = C.outline; ctx.lineWidth = 2; ctx.stroke(); text(ctx, note, nx + 14, ny + 20, 24, '#ffffff', { mono: 1, w: 500 }); }
  // ---- signed: a thin mint seam along the tab and a mint seal hanging on the tab corner
  if (signed) {
    ctx.strokeStyle = C.mint; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx0 + tabH + 4, T - tabH + 6); ctx.lineTo(tabR - 4, T - tabH + 6); ctx.stroke();
    if (seal !== 'front') {
    const r = low ? clamp(Math.round(w * 0.075), 7, 15) : 15, cx = tabR + (low ? 2 : 6), cy = T - tabH + (low ? 2 : 6);
    if (!low) { ctx.fillStyle = C.mint; ctx.beginPath(); ctx.moveTo(cx - 9, cy + 8); ctx.lineTo(cx - 12, cy + 27); ctx.lineTo(cx - 6, cy + 22); ctx.lineTo(cx - 1, cy + 27); ctx.lineTo(cx + 1, cy + 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(15,30,61,0.6)'; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.fillStyle = '#12304a'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(134,201,166,0.28)'; ctx.fill();
    ctx.strokeStyle = C.mint; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r - 1, 0, 7); ctx.stroke();
    ctx.lineWidth = low ? 1.5 : 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - r * 0.42, cy + 0.5); ctx.lineTo(cx - r * 0.1, cy + r * 0.36); ctx.lineTo(cx + r * 0.48, cy - r * 0.34); ctx.stroke();
    }
  }
  ctx.restore();
  return { left: L, right: R, top: T - tabH, bottom: B, tabRight: tabR + tabH };
}

/** drawTrail(ctx, {x1, y1, x2, y2, color, alpha, phase}): the dotted trail from an original to its copy (curved, 3 px dots every 10 px). */
export function drawTrail(ctx, o) {
  const { x1, y1, x2, y2, color = C.cool, alpha = 1, phase = 0 } = o, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, bend = len * 0.18;
  const c1 = [x1 + dx * 0.33 + nx * bend, y1 + dy * 0.33 + ny * bend], c2 = [x1 + dx * 0.66 + nx * bend, y1 + dy * 0.66 + ny * bend];
  const pt = (u) => [(1 - u) ** 3 * x1 + 3 * (1 - u) ** 2 * u * c1[0] + 3 * (1 - u) * u * u * c2[0] + u ** 3 * x2, (1 - u) ** 3 * y1 + 3 * (1 - u) ** 2 * u * c1[1] + 3 * (1 - u) * u * u * c2[1] + u ** 3 * y2];
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; const cnt = Math.max(2, Math.round(len / 10));
  for (let i = 0; i <= cnt; i++) { const [px, py] = pt(((i + (phase % 1)) / cnt) % 1.0001 > 1 ? 1 : Math.min(1, (i + (phase % 1)) / cnt)); ctx.beginPath(); ctx.arc(px, py, 2, 0, 7); ctx.fill(); }
  ctx.restore();
}

/** drawHistory(ctx, {x, y, w, h, n, colors, alpha}): x, y = top left. n commit lines, 3 px with 1 px gaps (pitch 4); if n does not
 *  fit in h, they are grouped into bands (one line stands for several). Lines sit on whole pixels, so no shimmer. */
export function drawHistory(ctx, o) {
  const { x, y, w, h, n = 12, colors = [C.cool], alpha = 1 } = o, cap = Math.max(1, Math.floor((h + 1) / 4)), rows = Math.min(n, cap), r = seed('hist' + n);
  ctx.save(); ctx.globalAlpha = alpha; const x0 = Math.round(x), y0 = Math.round(y);
  for (let i = 0; i < rows; i++) { const first = Math.floor(i * n / rows), len = Math.round(w * (0.55 + 0.45 * r())); ctx.fillStyle = colors[first % colors.length]; ctx.fillRect(x0, y0 + i * 4, len, 3); }
  ctx.restore(); return rows;
}

// ---------------------------------------------------------------------------------------------------------------- light
/** drawLight(ctx, {x, y, r, color, name, alpha, pulse, phase, detail, nameBelow, nameSize}) (nameBelow: name centred under the light, 24 px, no pill; nameSize: pill font, default 27, min 24): x, y = centre of the core; r = core radius (about 12);
 *  the name sits in a dark pill to the right. Returns the right edge. phase (radians) turns the orbit ticks. */
/** lightPitch(r): the least centre-to-centre distance between two lights (2.2 x the orbit radius), so halos and rings never touch. */
export const lightPitch = (r = 12) => Math.round(2.2 * 3.3 * r);
export function drawLight(ctx, o) {
  const { x, y, r = 12, color = C.sky, name = '', alpha = 1, pulse = 0, phase = 0, detail = 'full', nameBelow = false, nameSize = 27 } = o, p = clamp(pulse);
  if (detail === 'low') { // cover-thumbnail size: core and one halo
    ctx.save(); ctx.globalAlpha = alpha; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.6); g.addColorStop(0, rgba(color, 0.7 + 0.2 * p)); g.addColorStop(0.4, rgba(color, 0.25)); g.addColorStop(1, rgba(color, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, 7); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, 7); ctx.fill(); ctx.restore(); return x + r * 2.6;
  }
  ctx.save(); ctx.globalAlpha = alpha;
  const R3 = r * 3.6;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, R3); halo.addColorStop(0, rgba(color, 0.55 + 0.3 * p)); halo.addColorStop(0.28, rgba(color, 0.2 + 0.2 * p)); halo.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, R3, 0, 7); ctx.fill();
  // two soft halo rings
  for (const [k, lw, a] of [[1.7, 4, 0.34 + 0.34 * p], [2.55, 3, 0.16 + 0.22 * p]]) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 9; ctx.strokeStyle = rgba(color, a); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r * k, 0, 7); ctx.stroke(); ctx.restore(); }
  // a thin orbit ring with four small ticks
  const ro = r * 3.3; ctx.strokeStyle = rgba(color, 0.62); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, ro, 0, 7); ctx.stroke();
  for (let i = 0; i < 4; i++) { const a = phase + i * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); ctx.beginPath(); ctx.moveTo(x + c * (ro - 5), y + s * (ro - 5)); ctx.lineTo(x + c * (ro + 5), y + s * (ro + 5)); ctx.lineWidth = 2; ctx.stroke(); }
  const dot = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, 0, x, y, r); dot.addColorStop(0, '#ffffff'); dot.addColorStop(0.45, color); dot.addColorStop(1, rgba(color, 0.85));
  ctx.fillStyle = dot; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, 7); ctx.fill();
  let right = x + ro + 5;
  const ns = Math.max(24, nameSize);
  if (name && nameBelow) { text(ctx, name, x, y + ro + 24, 24, '#ffffff', { mono: 1, w: 500, al: 'center' }); }
  else if (name) {
    ctx.font = `500 ${ns}px ${MONO}`; const tw = ctx.measureText(name).width, ph = Math.max(46, ns + 19), pw = Math.round(tw + 34), px = Math.round(x + ro + 12), py = Math.round(y - ph / 2);
    roundRect(ctx, px, py, pw, ph, ph / 2); ctx.fillStyle = 'rgba(8,16,36,0.94)'; ctx.fill();
    ctx.strokeStyle = C.outline; ctx.lineWidth = 2; roundRect(ctx, px, py, pw, ph, ph / 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 22, py + 3.5); ctx.lineTo(px + pw - 22, py + 3.5); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(px + 17, y, 4.5, 0, 7); ctx.fill();
    text(ctx, name, px + 29, y + 1, ns, '#ffffff', { mono: 1, w: 500 }); right = px + pw;
  }
  ctx.restore(); return right;
}

// ---------------------------------------------------------------------------------------------------------------- key card
function keyGlyph(ctx, cx, cy, s, col) { // a tiny key: ring, shaft, two teeth
  ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-s * 0.3, 0, s * 0.2, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * 0.1, 0); ctx.lineTo(s * 0.42, 0); ctx.moveTo(s * 0.28, 0); ctx.lineTo(s * 0.28, s * 0.17); ctx.moveTo(s * 0.42, 0); ctx.lineTo(s * 0.42, s * 0.17); ctx.stroke(); ctx.restore();
}
/** drawKeyCard(ctx, {x, y, w, file, fingerprint, color, alpha}): x, y = centre; h = 0.31 w (at most 140; taller only when a long name wraps). Use w >= 460 for the 24 px
 *  file name and the 24 px fingerprint (the first 8 hex digits are shown; the identicon at the right is derived from all the hex given). */
export function drawKeyCard(ctx, o) {
  const { x, y, w, file = '', fingerprint = '', color = C.mint, alpha = 1 } = o, h0 = Math.round(Math.min(w * 0.31, 140)), L = Math.round(x - w / 2), R = L + w;
  // a file name is never ellipsised: if it does not fit at 24 px it wraps at natural breaks (after 'cl-1.', before '.json') and the card grows
  const room0 = w - 22 - Math.round(h0 * 0.64) - 16 - 81; ctx.font = `500 24px ${MONO}`;
  let fl = [file]; if (ctx.measureText(file).width > room0) { const j = file.lastIndexOf('.json'), a = j > 0 ? [file.slice(0, j), file.slice(j)] : [file]; fl = ctx.measureText(a[0]).width <= room0 ? a : (() => { const d = a[0].indexOf('.') + 1, b = d > 0 && d < a[0].length ? [a[0].slice(0, d), a[0].slice(d), ...a.slice(1)] : a; return b; })(); }
  const h = Math.max(h0, fl.length * 28 + 10 + 26 + 44), T = Math.round(y - h / 2), B = T + h;
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, x, B + 8, w * 0.56, 12, 0.55);
  const g = ctx.createLinearGradient(0, T, 0, B); g.addColorStop(0, '#223f72'); g.addColorStop(0.5, '#192f58'); g.addColorStop(1, '#14264a');
  roundRect(ctx, L, T, w, h, 14); ctx.fillStyle = g; ctx.fill();
  ctx.save(); roundRect(ctx, L, T, w, h, 14); ctx.clip();
  grain(ctx, 'card' + file, L, T, w, h, 0.03);
  const sh = ctx.createLinearGradient(0, B - 20, 0, B); sh.addColorStop(0, 'rgba(4,10,26,0)'); sh.addColorStop(1, 'rgba(4,10,26,0.35)'); ctx.fillStyle = sh; ctx.fillRect(L, B - 20, w, 20);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L + 14, T + 3.5); ctx.lineTo(R - 14, T + 3.5); ctx.stroke();
  ctx.strokeStyle = rgba(color, 0.28); ctx.lineWidth = 1; roundRect(ctx, L + 6.5, T + 6.5, w - 13, h - 13, 9); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = 2; roundRect(ctx, L + 1, T + 1, w - 2, h - 2, 14); ctx.stroke();
  // the punched hole, with a key glyph in it
  const hx = L + 38, hy = Math.round(y), hr = 21;
  ctx.fillStyle = C.ground; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill();
  const ih = ctx.createLinearGradient(0, hy - hr, 0, hy + hr); ih.addColorStop(0, 'rgba(0,0,0,0.5)'); ih.addColorStop(0.5, 'rgba(0,0,0,0)'); ctx.strokeStyle = ih; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, hr - 1.5, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(color, 0.7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.stroke(); keyGlyph(ctx, hx, hy, 24, color);
  // identicon at the right
  const box = Math.round(h0 * 0.64), bx = R - 22 - box, by = Math.round(y - box / 2), cell = (box - 12) / 5, id = identicon(fingerprint), sd = shades(fingerprint);
  roundRect(ctx, bx, by, box, box, 8); ctx.fillStyle = '#0f1e3d'; ctx.fill(); ctx.strokeStyle = rgba(color, 0.55); ctx.lineWidth = 1.5; roundRect(ctx, bx + 0.5, by + 0.5, box - 1, box - 1, 8); ctx.stroke();
  for (let i = 0; i < 25; i++) if (id[i]) { const cx = bx + 6 + (i % 5) * cell, cy = by + 6 + Math.floor(i / 5) * cell; ctx.fillStyle = rgba(color, sd[i]); roundRect(ctx, cx + 1, cy + 1, cell - 2, cell - 2, 2.5); ctx.fill(); }
  // file name and fingerprint
  const tx = hx + hr + 22, room = bx - 16 - tx;
  const blockH = fl.length * 28 + 10 + 26, y0 = y - blockH / 2;
  fl.forEach((ln, i) => text(ctx, ln, tx, y0 + 14 + i * 28, 24, '#ffffff', { mono: 1, w: 500 }));
  const sepY = Math.round(y0 + fl.length * 28 + 4); ctx.fillStyle = 'rgba(58,74,107,0.9)'; ctx.fillRect(tx, sepY, room, 1);
  const fp = String(fingerprint).replace(/^sha256:/, '').slice(0, 8), grp = fp.match(/.{1,4}/g)?.join(' ') || '';
  ctx.font = `400 24px ${MONO}`; text(ctx, grp, tx, sepY + 22, 24, color, { mono: 1 });
  ctx.restore(); return { left: L, right: R, top: T, bottom: B };
}

// ---------------------------------------------------------------------------------------------------------------- film frame
/** drawFilmFrame(ctx, {x, y, w, h, image, alpha}): x, y = centre. Sprocket holes down both sides; image (a loaded
 *  HTMLImageElement) is drawn cover-fitted inside, else a miniature of the film's own picture. credit (24 px+, secondary) is
 *  printed under the frame, e.g. 'frame from AgileCell__Video__SSC-Folk-Heritage'; creditW limits its width (default 640). */
export function drawFilmFrame(ctx, o) {
  const { x, y, w, h, image, credit = '', creditW = 640, alpha = 1 } = o, L = Math.round(x - w / 2), T = Math.round(y - h / 2), R = L + w, B = T + h, sc = clamp(h / 200, 0.55, 1);
  const band = Math.round(34 * sc), hw = Math.round(11 * sc), hh = Math.round(15 * sc), pitch = Math.round(24 * sc), cnt = Math.floor((h - 14) / pitch), y0 = T + (h - (cnt - 1) * pitch) / 2;
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, x, B + 7, w * 0.54, 9, 0.5);
  const g = ctx.createLinearGradient(0, T, 0, B); g.addColorStop(0, '#162a4f'); g.addColorStop(1, '#0b1731');
  roundRect(ctx, L, T, w, h, 7); ctx.fillStyle = g; ctx.fill();
  for (const sx of [L + band / 2, R - band / 2]) for (let i = 0; i < cnt; i++) {
    const hx = Math.round(sx - hw / 2), hy = Math.round(y0 + i * pitch - hh / 2);
    ctx.fillStyle = C.ground; roundRect(ctx, hx, hy, hw, hh, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 1; roundRect(ctx, hx + 0.5, hy + 0.5, hw - 1, hh - 1, 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.moveTo(hx + 3, hy + hh + 0.5); ctx.lineTo(hx + hw - 3, hy + hh + 0.5); ctx.stroke();
  }
  const ix = L + band + 4, iy = T + Math.round(9 * sc), iw = w - 2 * band - 8, ih = h - 2 * Math.round(9 * sc);
  ctx.save(); roundRect(ctx, ix, iy, iw, ih, 3); ctx.clip();
  if (image && image.width) { const k = Math.max(iw / image.width, ih / image.height), dw = image.width * k, dh = image.height * k; ctx.drawImage(image, ix + (iw - dw) / 2, iy + (ih - dh) / 2, dw, dh); }
  else {
    const d = ctx.createLinearGradient(ix, iy, ix + iw, iy + ih); d.addColorStop(0, '#142a52'); d.addColorStop(1, '#0a1630'); ctx.fillStyle = d; ctx.fillRect(ix, iy, iw, ih);
    const lt = ctx.createRadialGradient(ix + iw * 0.3, iy + ih * 0.2, 0, ix + iw * 0.3, iy + ih * 0.2, iw * 0.7); lt.addColorStop(0, 'rgba(143,184,255,0.16)'); lt.addColorStop(1, 'rgba(143,184,255,0)'); ctx.fillStyle = lt; ctx.fillRect(ix, iy, iw, ih);
    for (let yy = iy + 2; yy < iy + ih; yy += 4) { ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(ix, yy, iw, 1); }
    // no generic play glyph: the fallback is a miniature of the film's own picture, the folder with three agent lights
    const fw = iw * 0.46, fh = ih * 0.46; drawFolder(ctx, { x: ix + iw * 0.36, y: iy + ih * 0.6, w: fw, h: fh, sheets: ['', ''], detail: 'low', signed: true });
    [[0.8, 0.3, C.sky], [0.86, 0.52, C.lilac], [0.8, 0.74, C.rose]].forEach(([u, v, c]) => { const px = ix + iw * u, py = iy + ih * v, g2 = ctx.createRadialGradient(px, py, 0, px, py, ih * 0.14); g2.addColorStop(0, rgba(c, 0.7)); g2.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(px, py, ih * 0.14, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, Math.max(2, ih * 0.03), 0, 7); ctx.fill(); });
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1; roundRect(ctx, ix - 0.5, iy - 0.5, iw + 1, ih + 1, 3); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.moveTo(L + 9, T + 3.5); ctx.lineTo(R - 9, T + 3.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; roundRect(ctx, L + 1, T + 1, w - 2, h - 2, 7); ctx.stroke();
  if (credit) { ctx.font = `400 24px ${MONO}`; text(ctx, fit(ctx, credit, creditW), x, B + 28, 24, C.sec, { mono: 1, al: 'center' }); }
  ctx.restore(); return { left: L, right: R, top: T, bottom: B };
}

// ---------------------------------------------------------------------------------------------------------------- page
/** drawPage(ctx, {x, y, w, h, address, title, progress, alpha}): x, y = centre. The real page in miniature: a tab with the title,
 *  the address bar (24 px mono, middle-ellipsised if long), then a heading, a hero frame and sections. progress 0..1 draws
 *  the content in from the top. */
export function drawPage(ctx, o) {
  const { x, y, w, h, address = '', title = '', progress = 1, alpha = 1 } = o, p = clamp(progress), L = Math.round(x - w / 2), T = Math.round(y - h / 2), R = L + w, B = T + h, tabs = 38;
  ctx.font = `400 24px ${MONO}`; const room = w - 16 - 14 - 56, two = ctx.measureText(address).width > room, bar = two ? 80 : 48, head = tabs + bar; // the address is shown in full: two lines if it needs them
  let adr = [address]; if (two) { const k = address.indexOf('.video'), cut = k >= 0 ? k + 6 : address.lastIndexOf('.', Math.floor(address.length / 2)); adr = [address.slice(0, cut), address.slice(cut)]; }
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, x + w * 0.03, B + 10, w * 0.56, 14, 0.55);
  const g = ctx.createLinearGradient(0, T, 0, B); g.addColorStop(0, '#1b3260'); g.addColorStop(1, C.panel);
  roundRect(ctx, L, T, w, h, 12); ctx.fillStyle = g; ctx.fill();
  ctx.save(); roundRect(ctx, L, T, w, h, 12); ctx.clip();
  ctx.fillStyle = '#0f1e3d'; ctx.fillRect(L, T, w, tabs);
  const tb = ctx.createLinearGradient(0, T + tabs, 0, T + head); tb.addColorStop(0, '#294a82'); tb.addColorStop(1, '#1d3866'); ctx.fillStyle = tb; ctx.fillRect(L, T + tabs, w, bar);
  ctx.fillStyle = 'rgba(4,10,26,0.5)'; ctx.fillRect(L, T + head, w, 1); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(L, T + head + 1, w, 1);
  grain(ctx, 'page', L, T + head, w, h - head, 0.02);
  // the browser tab with the page title
  ctx.font = `600 24px ${FONT}`; const ttl = fit(ctx, title, w * 0.5), tw = Math.round(ctx.measureText(ttl).width + 36), tx = L + 14;
  poly(ctx, [[tx - 8, T + tabs], [tx, T + 7], [tx + tw, T + 7], [tx + tw + 8, T + tabs]], [4, 8, 8, 4]); ctx.fillStyle = '#294a82'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, ttl, tx + 18, T + tabs / 2 + 4, 24, '#ffffff', { w: 600 });
  // the address bar with a lock
  const ax = L + 16, aw = R - 14 - ax, ay = T + tabs + 6, ah = bar - 12; // bar grows to two lines when needed
  roundRect(ctx, ax, ay, aw, ah, ah / 2); ctx.fillStyle = C.ground; ctx.fill(); ctx.strokeStyle = C.outline; ctx.lineWidth = 1.5; roundRect(ctx, ax + 0.5, ay + 0.5, aw - 1, ah - 1, ah / 2); ctx.stroke();
  const lx = ax + 20, ly = T + tabs + bar / 2; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(lx, ly - 3, 4.2, Math.PI, 0); ctx.stroke(); roundRect(ctx, lx - 6.5, ly - 2, 13, 10, 2); ctx.fill();
  ctx.font = `400 24px ${MONO}`; adr.forEach((ln, i) => text(ctx, ln, ax + 40, ly + 1 + (adr.length === 2 ? (i ? 15 : -15) : 0), 24, '#ffffff', { mono: 1 }));
  // content, revealed from the top
  const cy0 = T + head + 2, ch = h - head - 2, reveal = ch * p, pad = 26, cw = w - 2 * pad;
  ctx.save(); ctx.beginPath(); ctx.rect(L, cy0, w, reveal); ctx.clip();
  text(ctx, fit(ctx, title, cw), L + pad, cy0 + 32, 30, '#ffffff', { w: 700 });
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(L + pad, cy0 + 56, cw, 1);
  const hw = Math.round(Math.min(cw * 0.46, (ch - 76) * 16 / 9)), hh = Math.round(hw * 9 / 16), hy = cy0 + 72;
  drawFilmFrame(ctx, { x: L + pad + hw / 2, y: hy + hh / 2, w: hw, h: hh });
  const r = seed('page' + address), lx0 = L + pad + hw + 22, lw0 = R - pad - lx0;
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i === 0 ? 'rgba(255,255,255,0.78)' : 'rgba(154,167,189,0.62)'; roundRect(ctx, lx0, hy + 6 + i * 22, lw0 * (i === 4 ? 0.5 : 0.78 + 0.22 * r()), 8, 4); ctx.fill(); }
  const sy = hy + hh + 22, sh = B - sy - 22;
  if (sh >= 50) for (let i = 0; i < 3; i++) { const cwid = (cw - 24) / 3, cx = L + pad + i * (cwid + 12); roundRect(ctx, cx, sy, cwid, Math.min(sh, 96), 8); ctx.fillStyle = 'rgba(4,10,26,0.3)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; roundRect(ctx, cx + 0.5, sy + 0.5, cwid - 1, Math.min(sh, 96) - 1, 8); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; roundRect(ctx, cx + 12, sy + 14, cwid * 0.5, 7, 3.5); ctx.fill(); ctx.fillStyle = 'rgba(154,167,189,0.5)'; for (let j = 0; j < 2; j++) { roundRect(ctx, cx + 12, sy + 34 + j * 16, cwid * (0.55 + 0.3 * r()), 6, 3); ctx.fill(); } }
  ctx.restore();
  if (p > 0 && p < 1) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(L, cy0 + reveal - 1, w, 2); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L + 13, T + 3.5); ctx.lineTo(R - 13, T + 3.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; roundRect(ctx, L + 1, T + 1, w - 2, h - 2, 12); ctx.stroke();
  ctx.restore(); return { left: L, right: R, top: T, bottom: B };
}

// ---------------------------------------------------------------------------------------------------------------- commit chip
/** drawCommitChip(ctx, {x, y, sha, agent, color, signed, alpha}): x, y = centre. Returns its width. */
export function drawCommitChip(ctx, o) {
  const { x, y, sha = '', agent = '', color = C.sky, signed = false, alpha = 1 } = o, h = 48;
  ctx.font = `500 24px ${MONO}`; const sw = ctx.measureText(sha).width; ctx.font = `400 24px ${MONO}`; const aw = ctx.measureText(agent).width;
  const w = Math.round(22 + 24 + sw + 16 + 1 + 16 + aw + (signed ? 22 + 20 : 0) + 18), L = Math.round(x - w / 2), T = Math.round(y - h / 2);
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, x + 6, T + h + 4, w * 0.5, 6, 0.45); roundRect(ctx, L, T, w, h, h / 2); ctx.fillStyle = C.panel; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.26)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L + 22, T + 3.5); ctx.lineTo(L + w - 22, T + 3.5); ctx.stroke();
  ctx.strokeStyle = signed ? 'rgba(134,201,166,0.75)' : 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5; roundRect(ctx, L + 0.75, T + 0.75, w - 1.5, h - 1.5, h / 2); ctx.stroke();
  const dx = L + 24, dy = Math.round(y);
  ctx.fillStyle = rgba(color, 0.3); ctx.beginPath(); ctx.arc(dx, dy, 11, 0, 7); ctx.fill(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(dx, dy, 7, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(dx - 2, dy - 2, 2, 0, 7); ctx.fill();
  let cx = dx + 24; text(ctx, sha, cx, y + 1, 24, '#ffffff', { mono: 1, w: 500 }); cx += sw + 16;
  ctx.fillStyle = C.outline; ctx.fillRect(cx, T + 11, 1, h - 22); cx += 17; text(ctx, agent, cx, y + 1, 24, C.sec, { mono: 1 }); cx += aw + 14;
  if (signed) {
    const tx = cx + 11, r = 11; ctx.fillStyle = 'rgba(134,201,166,0.18)'; ctx.beginPath(); ctx.arc(tx, dy, r, 0, 7); ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(tx, dy, r, 0, 7); ctx.stroke();
    ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tx - 4.5, dy + 0.5); ctx.lineTo(tx - 1.2, dy + 4); ctx.lineTo(tx + 5, dy - 3.5); ctx.stroke();
  }
  ctx.restore(); return w;
}

// ---------------------------------------------------------------------------------------------------------------- gate
/** drawGate(ctx, {x, y, w, open, approved, who, alpha}): x, y = centre; w = outer width across both posts (about 110 to 240).
 *  The bar lifts as open rises; with approved, a 56 px tick circle (mint) and an amber light stand to the right
 *  (they need about 130 px more room). who (optional, 24 px mono pill under the gate, shown closed and open), e.g. 'Dinis approves'. */
export function drawGate(ctx, o) {
  const { x, y, w, open = 0, approved = false, who = '', alpha = 1 } = o, op = clamp(open), L = Math.round(x - w / 2), R = L + w, ph = 124, T = Math.round(y - ph / 2), B = T + ph, pw = 24;
  ctx.save(); ctx.globalAlpha = alpha;
  groundShadow(ctx, x, B + 8, w * 0.7, 13, 0.6);
  const post = (px, side) => {
    const g = ctx.createLinearGradient(px, 0, px + pw, 0); g.addColorStop(0, '#3a62a0'); g.addColorStop(0.45, '#2c518c'); g.addColorStop(1, '#223f72'); // lifted so the posts never read navy on navy
    roundRect(ctx, px, T + 12, pw, ph - 12, 5); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; roundRect(ctx, px + 1, T + 13, pw - 2, ph - 13, 5); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 3.5, T + 20); ctx.lineTo(px + 3.5, B - 14); ctx.stroke();
    const base = ctx.createLinearGradient(0, B - 10, 0, B + 4); base.addColorStop(0, '#2a4a84'); base.addColorStop(1, '#16294d'); roundRect(ctx, px - 8, B - 10, pw + 16, 14, 4); ctx.fillStyle = base; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.5; roundRect(ctx, px - 7.25, B - 9.25, pw + 14.5, 12.5, 4); ctx.stroke();
    const cap = ctx.createLinearGradient(0, T, 0, T + 14); cap.addColorStop(0, '#34588f'); cap.addColorStop(1, '#223f72'); roundRect(ctx, px - 5, T, pw + 10, 14, 5); ctx.fillStyle = cap; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.globalAlpha *= 0.9; ctx.lineWidth = 2; roundRect(ctx, px - 4, T + 1, pw + 8, 12, 5); ctx.stroke(); ctx.globalAlpha /= 0.9;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px - 1, T + 3.5); ctx.lineTo(px + pw + 1, T + 3.5); ctx.stroke();
  };
  post(L, -1); post(R - pw, 1);
  // the barrier arm: pivots from the left post at two thirds of the post height and lifts on `open`; a latch on the right post and a padlock on the arm while closed
  const hubX = L + pw / 2, hubY = Math.round(B - ph * 0.66), armLen = R - pw / 2 - hubX - 2, ah = 18, ang = -op * 0.95;
  const latchX = R - pw - 8; roundRect(ctx, latchX, hubY - 15, 14, 30, 4); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2; roundRect(ctx, latchX + 1, hubY - 14, 12, 28, 4); ctx.stroke();
  ctx.save(); ctx.translate(hubX, hubY); ctx.rotate(ang);
  const bg = ctx.createLinearGradient(0, -ah / 2, 0, ah / 2); bg.addColorStop(0, C.panelHi); bg.addColorStop(1, C.panel);
  ctx.save(); ctx.shadowColor = 'rgba(2,6,16,0.5)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3; roundRect(ctx, -22, -ah / 2, armLen + 22, ah, 5); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-14, -ah / 2 + 3.5); ctx.lineTo(armLen - 6, -ah / 2 + 3.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; roundRect(ctx, -21, -ah / 2 + 1, armLen + 20, ah - 2, 5); ctx.stroke();
  const la = 1 - clamp(op * 6); // the padlock, only while closed
  if (la > 0.01) { ctx.globalAlpha *= la; const lx = armLen * 0.58; ctx.fillStyle = C.panel; roundRect(ctx, lx - 13, -13, 26, 26, 6); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; roundRect(ctx, lx - 12, -12, 24, 24, 6); ctx.stroke(); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(lx, -2.5, 4.6, Math.PI, 0); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; roundRect(ctx, lx - 6.5, -1, 13, 9.5, 2); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#2a4c86'; ctx.beginPath(); ctx.arc(hubX, hubY, 10, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(hubX, hubY, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#9aa7bd'; ctx.beginPath(); ctx.arc(hubX, hubY, 3, 0, 7); ctx.fill();
  if (approved) {
    const cx = R + 50, cy = Math.round(y), r = 28;
    ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(134,201,166,0.16)'; ctx.fill();
    ctx.strokeStyle = C.mint; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r - 1.5, 0, 7); ctx.stroke(); ctx.strokeStyle = 'rgba(134,201,166,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r - 7, 0, 7); ctx.stroke();
    ctx.strokeStyle = C.mint; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - 10, cy + 1); ctx.lineTo(cx - 3, cy + 8); ctx.lineTo(cx + 11, cy - 8); ctx.stroke();
    // the amber light: a flat lens in a housing, no glow
    const lx = cx + r + 34, ly = cy;
    roundRect(ctx, lx - 17, ly - 24, 34, 48, 8); ctx.fillStyle = '#10203f'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; roundRect(ctx, lx - 16, ly - 23, 32, 46, 8); ctx.stroke();
    const lens = ctx.createRadialGradient(lx - 3, ly - 3, 1, lx, ly, 12); lens.addColorStop(0, '#ffe3a0'); lens.addColorStop(0.6, C.amber); lens.addColorStop(1, '#e0a733'); ctx.fillStyle = lens; ctx.beginPath(); ctx.arc(lx, ly, 11.5, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(lx - 4, ly - 4, 2.6, 0, 7); ctx.fill();
  }
  if (who) { ctx.font = `500 24px ${MONO}`; const nw = Math.round(ctx.measureText(who).width + 32), nx = Math.round(x - nw / 2), ny = B + 30; roundRect(ctx, nx, ny, nw, 40, 20); ctx.fillStyle = 'rgba(8,16,36,0.94)'; ctx.fill(); ctx.strokeStyle = C.outline; ctx.lineWidth = 2; ctx.stroke(); text(ctx, who, nx + 16, ny + 21, 24, '#ffffff', { mono: 1, w: 500 }); }
  ctx.restore(); return { left: L, right: R, top: T, bottom: B };
}

// ---------------------------------------------------------------------------------------------------------------- rented things
/** drawRented(ctx, {x, y, w, kind, fade, alpha}): the things a sovereign website does NOT need, in the 'fade' tone (#6f7c99,
 *  shapes only: no words, no logos). x, y = centre, w = width; kind 'server' (rack unit, h = 0.34 w), 'database' (cylinder,
 *  h = 1.05 w), 'invoice' (paper bill, h = 1.3 w) or 'dashboard' (admin window with a chart, h = 0.72 w). fade 0..1 dissolves it:
 *  alpha down, a slight drift downward and the shape sinking towards the ground. Same material and top-left light as the rest. */
export function drawRented(ctx, o) {
  const { x, y: y0, w, kind = 'server', fade = 0, alpha = 1 } = o, f = clamp(fade), y = y0 + f * 0.12 * w, FD = '#6f7c99', FD2 = '#4a5775', FD3 = '#343f5a', EDGE = 'rgba(160,172,196,0.9)';
  const h = { server: w * 0.34, database: w * 1.05, invoice: w * 1.3, dashboard: w * 0.72 }[kind] || w * 0.5, L = Math.round(x - w / 2), T = Math.round(y - h / 2), R = L + w, B = T + h;
  ctx.save(); ctx.globalAlpha = alpha * (1 - f) * (1 - f * 0.3);
  groundShadow(ctx, x + w * 0.05, B + 6, w * 0.6, Math.max(6, w * 0.07), 0.5);
  const body = (a, b) => { const g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, '#62708f'); g.addColorStop(0.5, FD2); g.addColorStop(1, FD3); return g; };
  const edge = (lw = 2) => { ctx.strokeStyle = EDGE; ctx.lineWidth = lw; };
  if (kind === 'server') {
    roundRect(ctx, L + 8, T, w - 16, h, 6); ctx.fillStyle = body(T, B); ctx.fill();
    for (const ex of [L, R - 9]) { roundRect(ctx, ex, T - 1, 9, h + 2, 3); ctx.fillStyle = FD2; ctx.fill(); edge(1.5); ctx.stroke(); ctx.fillStyle = FD3; ctx.beginPath(); ctx.arc(ex + 4.5, T + h * 0.3, 1.8, 0, 7); ctx.arc(ex + 4.5, T + h * 0.7, 1.8, 0, 7); ctx.fill(); }
    const bw = (w - 16) * 0.5 / 4;
    for (let i = 0; i < 4; i++) { const bx = L + 16 + i * (bw + 3), by = T + h * 0.2; roundRect(ctx, bx, by, bw, h * 0.6, 2); ctx.fillStyle = FD3; ctx.fill(); ctx.strokeStyle = 'rgba(160,172,196,0.55)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = 'rgba(160,172,196,0.5)'; ctx.fillRect(bx + bw * 0.25, by + h * 0.6 - 5, bw * 0.5, 2); }
    for (let i = 0; i < 3; i++) { const lx = R - 20 - i * 12, ly = T + h * 0.3; ctx.fillStyle = FD3; ctx.beginPath(); ctx.arc(lx, ly, 3.2, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(160,172,196,0.6)'; ctx.lineWidth = 1; ctx.stroke(); } // unlit
    for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(4,10,26,0.35)'; ctx.fillRect(L + 16 + (w - 16) * 0.56 + i * 4, T + h * 0.5, 2, h * 0.3); }
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L + 12, T + 3.5); ctx.lineTo(R - 12, T + 3.5); ctx.stroke(); edge(); roundRect(ctx, L + 9, T + 1, w - 18, h - 2, 6); ctx.stroke();
  } else if (kind === 'database') {
    const rx = w / 2 - 2, ry = Math.max(6, w * 0.14), cx = x;
    const path = () => { ctx.beginPath(); ctx.moveTo(cx - rx, T + ry); ctx.lineTo(cx - rx, B - ry); ctx.ellipse(cx, B - ry, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, T + ry); ctx.ellipse(cx, T + ry, rx, ry, 0, 0, Math.PI, true); ctx.closePath(); };
    const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, '#6d7b9a'); g.addColorStop(0.35, FD2); g.addColorStop(1, FD3); path(); ctx.fillStyle = g; ctx.fill();
    for (const k of [0.36, 0.68]) { ctx.strokeStyle = 'rgba(4,10,26,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, T + ry + (h - 2 * ry) * k, rx, ry, 0, 0, Math.PI); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, T + ry + (h - 2 * ry) * k + 2, rx, ry, 0, 0.1, Math.PI - 0.1); ctx.stroke(); }
    const lid = ctx.createLinearGradient(0, T, 0, T + 2 * ry); lid.addColorStop(0, '#7c8aa9'); lid.addColorStop(1, '#5a6786'); ctx.fillStyle = lid; ctx.beginPath(); ctx.ellipse(cx, T + ry, rx, ry, 0, 0, 7); ctx.fill();
    edge(); path(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, T + ry, rx, ry, 0, 0, 7); ctx.stroke();
  } else if (kind === 'invoice') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.035); const pl = -w / 2, pt = -h / 2;
    ctx.shadowColor = 'rgba(4,10,26,0.5)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 2;
    const g = ctx.createLinearGradient(0, pt, 0, pt + h); g.addColorStop(0, '#9ba5bb'); g.addColorStop(1, '#78839c'); roundRect(ctx, pl, pt, w, h, 3); ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(52,63,90,0.75)'; roundRect(ctx, pl + w * 0.1, pt + h * 0.08, w * 0.36, h * 0.045, 2); ctx.fill(); ctx.fillStyle = 'rgba(52,63,90,0.4)'; ctx.fillRect(pl + w * 0.1, pt + h * 0.17, w * 0.8, 1);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(52,63,90,0.45)'; roundRect(ctx, pl + w * 0.1, pt + h * (0.22 + i * 0.085), w * (i % 2 ? 0.55 : 0.7), h * 0.03, 1.5); ctx.fill(); ctx.fillRect(pl + w * 0.78, pt + h * (0.22 + i * 0.085), w * 0.12, h * 0.03); }
    ctx.strokeStyle = 'rgba(52,63,90,0.8)'; ctx.lineWidth = 2; roundRect(ctx, pl + w * 0.5, pt + h * 0.7, w * 0.4, h * 0.14, 3); ctx.stroke(); ctx.fillStyle = 'rgba(52,63,90,0.6)'; ctx.fillRect(pl + w * 0.56, pt + h * 0.765, w * 0.28, h * 0.03);
    ctx.fillStyle = FD3; ctx.beginPath(); ctx.moveTo(pl + w, pt + h - w * 0.18); ctx.lineTo(pl + w - w * 0.18, pt + h); ctx.lineTo(pl + w, pt + h); ctx.fill();
    ctx.strokeStyle = EDGE; ctx.lineWidth = 2; roundRect(ctx, pl + 1, pt + 1, w - 2, h - 2, 3); ctx.stroke(); ctx.restore();
  } else if (kind === 'dashboard') {
    roundRect(ctx, L, T, w, h, 7); ctx.fillStyle = body(T, B); ctx.fill();
    ctx.fillStyle = 'rgba(4,10,26,0.3)'; ctx.fillRect(L + 2, T + 2, w - 4, h * 0.14); ctx.fillStyle = 'rgba(160,172,196,0.55)'; roundRect(ctx, L + 10, T + h * 0.055, w * 0.25, h * 0.04, 2); ctx.fill();
    const nx = L + 8, ny = T + h * 0.2; for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(160,172,196,0.4)'; roundRect(ctx, nx, ny + i * h * 0.17, w * 0.18, h * 0.07, 2); ctx.fill(); }
    const cx0 = L + w * 0.3, cy0 = T + h * 0.22, cw = w * 0.62, ch = h * 0.62; ctx.strokeStyle = 'rgba(160,172,196,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0, cy0 + ch); ctx.lineTo(cx0 + cw, cy0 + ch); ctx.stroke();
    [0.35, 0.55, 0.45, 0.8, 0.65].forEach((v, i) => { ctx.fillStyle = 'rgba(160,172,196,0.55)'; ctx.fillRect(Math.round(cx0 + 6 + i * cw * 0.18), Math.round(cy0 + ch - ch * v), Math.round(cw * 0.1), Math.round(ch * v)); });
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L + 10, T + 3.5); ctx.lineTo(R - 10, T + 3.5); ctx.stroke(); edge(); roundRect(ctx, L + 1, T + 1, w - 2, h - 2, 7); ctx.stroke();
  }
  ctx.restore(); return { left: L, right: R, top: T, bottom: B };
}
