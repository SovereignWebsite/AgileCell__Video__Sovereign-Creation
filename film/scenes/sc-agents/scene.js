// Scene sc-agents: named agents, each accountable (own key, own repository), and a person's gate before anything leaves.
// 0-6 s agents arrive as lights on a ring round the cell's folder, each joined to a small folder of its own; 4-8 s each
// lights its key card; 8-12 s real commits stream in; 12-16 s the agents' draft, a film frame, waits at a gate that opens
// only when the amber light (the person) lights and ticks. Everything is drawn on one 2D canvas shown as a texture under
// an orthographic camera; render(t) is a pure function of t. Two layouts, 720x1280 and 1280x720. Apache-2.0.
import { DATA } from '../sc-data/data.js';

export const meta = {
  id: 'sc-agents',
  title: 'Agents with names and keys',
  beat: 'Each agent has a name, a signing key and a repository of its own; every change says who made it; agents draft, people approve.',
  seconds: 16,
  sources: [{ title: "The cell's keys", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/tree/dev/site/keys' }],
};

const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const NAVY = '#0f1e3d', PANEL = '#16294d', LINE = '#3a4a6b', MINT = '#86c9a6', AMBER = '#ffc857', WHITE = '#ffffff', SEC = '#9aa7bd';
const COLS = ["#8fb8ff", "#b9a7ff", "#f2a0c0", "#d9c7a0", "#8fb8ff", "#b9a7ff"];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const eOut = (x) => 1 - Math.pow(1 - clamp(x), 3), eIn = (x) => Math.pow(clamp(x), 3);

// the data: agents from the keys, home repositories matched by role, a few real commits
const agents = DATA.this_cell.keys.slice(0, 6).map((k, i) => ({ id: k.agent.split('@')[0], fp: k.signing, col: COLS[i] }));
const repos = DATA.agent_homes.repos.map((r) => r.split('/')[1]);
for (const a of agents) { const seg = a.id.replace(/^cl-1\./, '').toLowerCase(); a.repo = repos.find((r) => r.toLowerCase().includes(seg)) || null; }
// one line per agent: its newest commit that is not a bot's and not a merge
const commits = agents.map((a) => { const c = DATA.this_cell.commits.filter((c) => c.who === a.id && !/^Merge/.test(c.what)).pop(); return c && { sha: c.sha, utc: c.utc, agent: a }; })
  .filter(Boolean).sort((x, y) => x.utc.localeCompare(y.utc));
const ORDER = [0, 1, 2, 4, 5, 3]; // hexagon slots; the bottom one is left free for the frame's way down until a sixth agent comes

const PORT = {
  DW: 720, DH: 1280, C: [360, 380], fold: [66, 50], hero: [124, 94], R: 210, lr: 18, cap: [360, 624],
  feed: { cards: { x: 56, w: 608, top: 610, pad: 14 }, rows: { x: 56, w: 608, bottom: 852, K: 3, tick: 82, sha: 114, id: 254 } },
  gate: { c: [360, 735], vert: false, half: 250, gap: 105, v0: -215, v1: -85, v2: 70, hold: 96 },
  slots: [
    { light: [360, 170], folder: [462, 172], name: { x: 360, y: 138, a: 'center', v: 'bottom', w: 310 } },
    { light: [542, 275], folder: [612, 200], name: { x: 656, y: 303, a: 'right', v: 'top', w: 240 } },
    { light: [542, 485], folder: [612, 560], name: { x: 656, y: 455, a: 'right', v: 'bottom', w: 240 } },
    { light: [360, 590], folder: [462, 590], name: { x: 360, y: 622, a: 'center', v: 'top', w: 310 } },
    { light: [178, 485], folder: [108, 560], name: { x: 62, y: 455, a: 'left', v: 'bottom', w: 240 } },
    { light: [178, 275], folder: [108, 200], name: { x: 64, y: 303, a: 'left', v: 'top', w: 240 } },
  ],
};
const LAND = {
  DW: 1280, DH: 720, C: [380, 290], fold: [60, 46], hero: [116, 88], R: 125, lr: 18, cap: [380, 480],
  feed: { cards: { x: 700, w: 516, top: 130, pad: 14 }, rows: { x: 700, w: 516, bottom: 496, K: 5, tick: 724, sha: 754, id: 886 } },
  gate: { c: [1000, 290], vert: true, half: 105, gap: 70, v0: -480, v1: -100, v2: 150, hold: 120 },
  slots: [
    { light: [380, 165], folder: [462, 165], name: { x: 380, y: 133, a: 'center', v: 'bottom', w: 310 } },
    { light: [475, 215], folder: [580, 150], name: { x: 501, y: 215, a: 'left', v: 'mid', w: 190 } },
    { light: [475, 365], folder: [580, 430], name: { x: 501, y: 365, a: 'left', v: 'mid', w: 190 } },
    { light: [380, 415], folder: [462, 415], name: { x: 380, y: 447, a: 'center', v: 'top', w: 310 } },
    { light: [285, 365], folder: [180, 430], name: { x: 259, y: 365, a: 'right', v: 'mid', w: 190 } },
    { light: [285, 215], folder: [180, 100], name: { x: 259, y: 215, a: 'right', v: 'mid', w: 190 } },
  ],
};
const AT = (i) => 0.3 + 0.95 * i; // arrival of agent i
const LIT = (i) => 5.25 + 0.5 * i; // its key card

function wrap(ctx, text, maxW) {
  const toks = text.match(/[^./-]*[./-]|[^./-]+/g) || [text], lines = []; let cur = '';
  for (const tk of toks) { if (cur && ctx.measureText(cur + tk).width > maxW) { lines.push(cur); cur = tk; } else cur += tk; }
  if (cur) lines.push(cur); return lines;
}
function tickPath(ctx, x, y, s, p) { // a tick drawn progressively
  const pts = [[-0.5, 0.05], [-0.12, 0.42], [0.55, -0.4]], L1 = Math.hypot(0.38, 0.37), L2 = Math.hypot(0.67, 0.82), tot = L1 + L2, d = p * tot;
  ctx.beginPath(); ctx.moveTo(x + pts[0][0] * s, y + pts[0][1] * s);
  if (d <= L1) { const k = d / L1; ctx.lineTo(x + lerp(pts[0][0], pts[1][0], k) * s, y + lerp(pts[0][1], pts[1][1], k) * s); }
  else { ctx.lineTo(x + pts[1][0] * s, y + pts[1][1] * s); const k = (d - L1) / L2; ctx.lineTo(x + lerp(pts[1][0], pts[2][0], k) * s, y + lerp(pts[1][1], pts[2][1], k) * s); }
  ctx.stroke();
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function folder(ctx, cx, cy, w, h, col, lw, glow, fillA, dash) {
  const x0 = cx - w / 2, y0 = cy - h / 2, x1 = cx + w / 2, y1 = cy + h / 2, r = h * 0.14, th = h * 0.17, tw = w * 0.4;
  const path = () => { ctx.beginPath(); ctx.moveTo(x0 + r, y0); ctx.lineTo(x0 + tw, y0); ctx.lineTo(x0 + tw + th * 0.7, y0 + th); ctx.lineTo(x1 - r, y0 + th); ctx.arcTo(x1, y0 + th, x1, y0 + th + r, r); ctx.lineTo(x1, y1 - r); ctx.arcTo(x1, y1, x1 - r, y1, r); ctx.lineTo(x0 + r, y1); ctx.arcTo(x0, y1, x0, y1 - r, r); ctx.lineTo(x0, y0 + r); ctx.arcTo(x0, y0, x0 + r, y0, r); ctx.closePath(); };
  ctx.save(); path();
  const g = ctx.createRadialGradient(cx, cy + h * 0.1, 1, cx, cy + h * 0.1, w * 0.7); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save(); ctx.globalAlpha *= fillA; ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.shadowColor = col; ctx.shadowBlur = glow; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash([lw * 2.2, lw * 2]); ctx.stroke(); ctx.restore();
}
function light(ctx, x, y, r, col, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, col + 'aa'); g.addColorStop(0.35, col + '38'); g.addColorStop(1, col + '00');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 7); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffffcc'; ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, 7); ctx.fill(); ctx.restore();
}
function dotTrail(ctx, a, b, p, col, r) { // a travelling dot with a short trail, p 0..1
  const e = eOut(p); for (let k = 0; k < 7; k++) { const q = clamp(e - k * 0.035); ctx.globalAlpha = (1 - k / 7) * 0.7 * (1 - sstep((p - 0.8) / 0.2)); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(lerp(a[0], b[0], q), lerp(a[1], b[1], q), r * (1 - k * 0.1), 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function textBlock(ctx, lines, x, y, a, v, lh) {
  ctx.textAlign = a === 'center' ? 'center' : a; ctx.textBaseline = 'middle';
  const H = lines.length * lh, top = v === 'bottom' ? y - H : v === 'mid' ? y - H / 2 : y;
  lines.forEach((s, i) => ctx.fillText(s, x, top + lh * (i + 0.5)));
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  scene.add(quad);

  // a bottom-anchored feed: the newest item sits at the bottom, older ones rise and fade once more than K are newer
  function feed(S, items, Z, t, tEnd) {
    const out = 1 - sstep((t - tEnd) / 0.45); if (out <= 0) return;
    items.forEach((it, i) => {
      const p = clamp((t - it.t0) / 0.4); if (p <= 0) return;
      let shift = 0, newer = 0;
      for (let j = i + 1; j < items.length; j++) { const pj = clamp((t - items[j].t0) / 0.4); if (pj > 0) { shift += (items[j].h + 8) * eOut(pj); newer += eOut(pj); } }
      const al = eOut(p) * clamp(Z.K - newer, 0, 1) * out; if (al <= 0.01) return;
      it.draw(Z.x + 40 * (1 - eOut(p)), Z.bottom - it.h - shift, al, p);
    });
  }

  function draw(t, O) {
    const S = ctx, C = O.C;
    const bg = S.createRadialGradient(O.DW / 2, O.DH * 0.38, 40, O.DW / 2, O.DH * 0.45, Math.max(O.DW, O.DH) * 0.8); bg.addColorStop(0, '#142750'); bg.addColorStop(0.55, NAVY); bg.addColorStop(1, '#0a1630');
    S.fillStyle = bg; S.fillRect(0, 0, O.DW, O.DH);
    const G = O.gate, gx = G.c[0], gy = G.c[1], P = (u, v) => (G.vert ? [gx + v, gy + u] : [gx + u, gy + v]);
    const slot = (i) => O.slots[ORDER[i]];
    // ring and the cell's folder
    S.save(); S.strokeStyle = LINE; S.lineWidth = 2; S.setLineDash([3, 9]); S.globalAlpha = sstep(t / 0.6); S.beginPath(); S.arc(C[0], C[1], O.R, 0, 7); S.stroke(); S.restore();
    let pulse = 0; agents.forEach((a, i) => { const d = t - AT(i) - 0.7; if (d > 0 && d < 0.6) pulse = Math.max(pulse, Math.sin(d / 0.6 * Math.PI)); });
    folder(S, C[0], C[1], O.hero[0], O.hero[1], WHITE, 4, 20 + pulse * 22, 0.28 + pulse * 0.25, false);
    // the conduit from the folder to the gate (the frame's way)
    const cd = sstep((t - 11.6) / 0.5);
    if (cd > 0) { const a = G.vert ? [C[0] + O.hero[0] / 2 + 8, C[1]] : [C[0], C[1] + O.hero[1] / 2 + 8], b = P(0, -G.hold * 0 - 6); S.save(); S.globalAlpha = cd * 0.9; S.strokeStyle = SEC; S.lineWidth = 3; S.setLineDash([2, 10]); S.lineCap = 'round'; S.beginPath(); S.moveTo(a[0], a[1]); S.lineTo(lerp(a[0], b[0], eOut(cd)), lerp(a[1], b[1], eOut(cd))); S.stroke(); S.restore(); }

    agents.forEach((a, i) => {
      const sl = slot(i), p = clamp((t - AT(i)) / 0.8), e = eOut(p), L = sl.light; if (p <= 0) return;
      const dir = [L[0] - C[0], L[1] - C[1]], dl = Math.hypot(dir[0], dir[1]), off = (1 - e);
      const pos = [L[0] - dir[0] * off, L[1] - dir[1] * off];
      if (p < 1) for (let q = 1; q < 6; q++) { const ee = eOut(clamp(p - q * 0.04)), o2 = (1 - ee); S.globalAlpha = (1 - q / 6) * 0.5; S.fillStyle = a.col; S.beginPath(); S.arc(L[0] - dir[0] * o2, L[1] - dir[1] * o2, O.lr * 0.8, 0, 7); S.fill(); } S.globalAlpha = 1;
      const kp = (t - LIT(i) - 0.35) / 0.7; if (kp > 0 && kp < 1) { S.save(); S.strokeStyle = WHITE; S.globalAlpha = 1 - kp; S.lineWidth = 3; S.beginPath(); S.arc(L[0], L[1], O.lr * (1.4 + kp * 2.6), 0, 7); S.stroke(); S.restore(); }
      light(S, pos[0], pos[1], O.lr, a.col, sstep(p * 2.5));
      // its own small folder
      const fp = clamp((t - AT(i) - 0.45) / 0.55), F = sl.folder;
      if (fp > 0) {
        const fw = O.fold[0], fh = O.fold[1], dx = F[0] - L[0], dy = F[1] - L[1], dd = Math.hypot(dx, dy), ux = dx / dd, uy = dy / dd;
        const edge = Math.abs(ux * fh) > Math.abs(uy * fw) ? fw / 2 / Math.abs(ux) : fh / 2 / Math.abs(uy), a0 = O.lr + 6, a1 = dd - Math.min(edge, dd * 0.6) - 4, e2 = eOut(Math.min(1, fp * 1.6));
        S.save(); S.strokeStyle = SEC; S.globalAlpha = 0.8; S.lineWidth = 2.5; S.beginPath(); S.moveTo(L[0] + ux * a0, L[1] + uy * a0); S.lineTo(L[0] + ux * lerp(a0, a1, e2), L[1] + uy * lerp(a0, a1, e2)); S.stroke(); S.restore();
        const hl = sstep((t - AT(i) - 0.4) / 0.12) * (1 - sstep((t - AT(i) - 1.1) / 0.12));
        S.save(); S.globalAlpha = sstep((fp - 0.35) / 0.65); folder(S, F[0], F[1], fw * (1 + hl * 0.2), fh * (1 + hl * 0.2), a.repo ? WHITE : SEC, 3, a.repo ? 8 + hl * 14 : 0, a.repo ? 0.2 + hl * 0.2 : 0.06 + hl * 0.06, !a.repo); S.restore();
        if (hl > 0.01) { S.save(); S.globalAlpha = hl; S.textAlign = 'center'; S.textBaseline = 'middle'; if (a.repo) { S.font = `26px ${MONO}`; S.fillStyle = WHITE; S.fillText(a.repo, O.cap[0], O.cap[1]); } else { S.font = '26px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'; S.fillStyle = '#9aa7bd'; S.fillText('no home repository yet', O.cap[0], O.cap[1]); } S.restore(); }
      }
      // the name beside the light: white, always there once it has arrived
      S.save(); S.globalAlpha = sstep((p - 0.7) / 0.3); S.font = `28px ${MONO}`; S.fillStyle = WHITE; const n = sl.name; textBlock(S, wrap(S, a.id, n.w), n.x, n.y, n.a, n.v, 33); S.restore();
    });

    // 4 to 8 s: key cards in two fixed slots; a slot's old card has gone before the next one arrives
    const Zc = O.feed.cards;
    const cards = agents.map((a, i) => { S.font = `30px ${MONO}`; const lines = wrap(S, `site/keys/${a.id}.json`, Zc.w - Zc.pad * 2 - 14); return { a, i, lines, h: lines.length * 34 + 30 + Zc.pad }; });
    const hA = Math.max(...cards.filter((c) => c.i % 2 === 0).map((c) => c.h), 0);
    cards.forEach((c) => {
      const tIn = LIT(c.i) + 0.35, nxt = cards[c.i + 2], tOut = nxt ? LIT(c.i + 2) + 0.35 - 0.05 : 8.15, p = clamp((t - tIn) / 0.3), al = eOut(p) * (1 - sstep((t - (tOut - 0.2)) / 0.2));
      const tp = clamp((t - LIT(c.i)) / 0.4), y = Zc.top + (c.i % 2 ? hA + 12 : 0);
      if (tp > 0 && tp < 1) dotTrail(S, slot(c.i).light, [Zc.x + Zc.w / 2, y + c.h / 2], tp, c.a.col, 7);
      if (al <= 0.01) return;
      const x = Zc.x + 30 * (1 - eOut(p)), h = c.h;
      S.save(); S.globalAlpha = al; S.shadowColor = MINT; S.shadowBlur = 12 + 14 * (1 - p); rr(S, x, y, Zc.w, h, 12); S.fillStyle = PANEL; S.fill(); S.shadowBlur = 0; S.strokeStyle = MINT; S.lineWidth = 2.5; S.stroke();
      S.fillStyle = c.a.col; rr(S, x + 1, y + 12, 6, h - 24, 3); S.fill();
      S.font = `30px ${MONO}`; S.fillStyle = WHITE; textBlock(S, c.lines, x + Zc.pad + 14, y + Zc.pad / 2 + 2, 'left', 'top', 34);
      S.font = `26px ${MONO}`; S.fillStyle = MINT; S.textAlign = 'left'; S.textBaseline = 'middle'; S.fillText(c.a.fp, x + Zc.pad + 14, y + h - Zc.pad / 2 - 17); S.restore();
    });

    // 8 to 12 s: one line per agent, its newest real commit, a mint tick for signed
    const rows = commits.map((c, j) => { const Z = O.feed.rows; S.font = `28px ${MONO}`; const lines = wrap(S, c.agent.id, Z.x + 608 - Z.id - 12 + (Z.w - 608)), h = lines.length * 34 + 18, r0 = 8.2 + 0.7 * j; return { t0: r0, h, draw(x, y, al) {
      S.save(); S.globalAlpha = al; rr(S, x, y, Z.w, h, 10); S.fillStyle = 'rgba(22,41,77,0.94)'; S.fill(); S.strokeStyle = LINE; S.lineWidth = 1; S.stroke();
      S.fillStyle = c.agent.col; rr(S, x + 1, y + 10, 6, h - 20, 3); S.fill();
      S.strokeStyle = MINT; S.lineWidth = 4; S.lineCap = 'round'; S.lineJoin = 'round'; tickPath(S, x + (Z.tick - Z.x), y + h / 2, 24, sstep((t - r0 - 0.2) / 0.3));
      S.font = `28px ${MONO}`; S.textAlign = 'left'; S.textBaseline = 'middle'; S.fillStyle = SEC; S.fillText(c.sha, x + (Z.sha - Z.x), y + h / 2);
      S.fillStyle = WHITE; textBlock(S, lines, x + (Z.id - Z.x), y + h / 2, 'left', 'mid', 34); S.restore(); } }; });
    feed(S, rows, O.feed.rows, t, 11.4);

    // 12 to 16 s: the draft gathers between the lights, drops to a gate, waits for a person
    const ga = sstep((t - 11.7) / 0.6), vS = G.v0, fa = sstep((t - 12.4) / 0.35);
    let v = vS; if (t > 12.7) v = lerp(G.v0, G.v1, eOut((t - 12.7) / 1.1)); if (t > 14.95) v = lerp(G.v1, G.v2, eIn((t - 14.95) / 1.05));
    const fpos = (vv) => P(0, vv);
    agents.forEach((a, i) => { const q = (t - (11.9 + 0.12 * i)) / 0.55; if (q > 0 && q < 1) dotTrail(S, slot(i).light, fpos(vS), q, a.col, 7); });
    // the gate: two posts and a bar between them; the bar lifts when the person approves
    S.save(); S.globalAlpha = ga; S.transform(...(G.vert ? [0, 1, 1, 0, gx, gy] : [1, 0, 0, 1, gx, gy]));
    S.fillStyle = SEC; rr(S, -G.half - 9, -46, 18, 92, 5); S.fill(); rr(S, G.half - 9, -46, 18, 92, 5); S.fill();
    { const lf = sstep((t - 14.7) / 0.5); S.save(); S.globalAlpha *= 1 - lf; S.translate(0, -70 * lf); S.fillStyle = SEC; rr(S, -G.half + 6, -5, G.half * 2 - 12, 10, 4); S.fill(); S.restore(); }
    S.restore();
    // the person: one amber light, and a large ring with a tick
    const lp = P(G.half, -74), cp = P(G.half + (G.vert ? 55 : -80), G.vert ? -74 : -74), lit = sstep((t - 13.9) / 0.35);
    S.save(); S.globalAlpha = ga;
    if (lit > 0) { S.globalAlpha = ga * lit; S.fillStyle = AMBER; S.beginPath(); S.arc(lp[0], lp[1], 17, 0, 7); S.fill(); S.globalAlpha = ga; } else { S.strokeStyle = SEC; S.lineWidth = 3; S.setLineDash([5, 6]); S.beginPath(); S.arc(lp[0], lp[1], 17, 0, 7); S.stroke(); S.setLineDash([]); }
    const rp = clamp((t - 14.15) / 0.3); S.strokeStyle = rp > 0 ? WHITE : SEC; S.lineWidth = 4; if (rp <= 0) S.setLineDash([4, 7]);
    S.beginPath(); S.arc(cp[0], cp[1], 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (rp > 0 ? rp : 1)); S.stroke(); S.setLineDash([]);
    const tp = clamp((t - 14.4) / 0.3); if (tp > 0) { S.strokeStyle = WHITE; S.lineWidth = 7; S.lineCap = 'round'; S.lineJoin = 'round'; tickPath(S, cp[0], cp[1] + 1, 40, tp); }
    S.restore();
    // the film frame
    if (fa > 0.01) {
      const F = G.vert ? [130, 82] : [150, 94], fw = F[0], fh = F[1], approved = sstep((t - 14.4) / 0.4), sz = lerp(0.7, 1, eOut((t - 12.4) / 0.4)), fc = fpos(v);
      S.save(); S.translate(fc[0], fc[1]); S.scale(sz, sz); S.globalAlpha = fa;
      S.shadowColor = WHITE; S.shadowBlur = 8 + 8 * approved; rr(S, -fw / 2, -fh / 2, fw, fh, 10); S.fillStyle = PANEL; S.fill(); S.strokeStyle = approved > 0.5 ? WHITE : SEC; S.lineWidth = 3; S.stroke(); S.shadowBlur = 0;
      S.fillStyle = LINE; for (let h = 0; h < 6; h++) { const hx = -fw / 2 + 14 + h * ((fw - 28 - 8) / 5); rr(S, hx, -fh / 2 + 6, 8, 8, 2); S.fill(); rr(S, hx, fh / 2 - 14, 8, 8, 2); S.fill(); }
      folder(S, 0, 0, fw * 0.42, fh * 0.42, WHITE, 2.5, 6, 0.25, false);
      agents.forEach((a, i) => { S.fillStyle = a.col; S.beginPath(); S.arc(-fw / 2 + 24 + i * 14, fh / 2 - 26, 4.5, 0, 7); S.fill(); });
      S.restore();
    }
  }

  return {
    render(t, w, h) {
      if (renderer.domElement.width !== w || renderer.domElement.height !== h) renderer.setSize(w, h, false);
      const O = h > w ? PORT : LAND; cv.width = O.DW; cv.height = O.DH;
      draw(reduced ? 14.6 : clamp(t, 0, meta.seconds), O);
      tex.needsUpdate = true; renderer.render(scene, cam);
    },
    dispose() { tex.dispose(); mat.dispose(); quad.geometry.dispose(); renderer.dispose(); },
  };
}
