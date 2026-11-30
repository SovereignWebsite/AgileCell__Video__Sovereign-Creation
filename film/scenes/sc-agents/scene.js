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
const COLS = ['#8fb8ff', '#b9a7ff', '#f2a0c0', '#d9c7a0', '#8fb8ff', '#b9a7ff'];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const eOut = (x) => 1 - Math.pow(1 - clamp(x), 3), eIn = (x) => Math.pow(clamp(x), 3);

// the data: agents from the keys, home repositories matched by role, a few real commits
const agents = DATA.this_cell.keys.slice(0, 4).map((k, i) => ({ id: k.agent.split('@')[0], fp: k.signing, col: COLS[i] }));
const repos = DATA.agent_homes.repos.map((r) => r.split('/')[1]);
for (const a of agents) { const seg = a.id.replace(/^cl-1\./, '').toLowerCase(); a.repo = repos.find((r) => r.toLowerCase().includes(seg)) || null; }
const commits = (() => {
  const ok = DATA.this_cell.commits.filter((c) => !/\[bot\]/.test(c.who) && !/^Merge/.test(c.what) && agents.some((a) => a.id === c.who));
  const pick = new Map(); for (const c of ok) pick.set(c.who, c); // newest per agent
  const chosen = new Set(pick.values()); const extra = ok.filter((c) => !chosen.has(c)).pop(); if (extra) chosen.add(extra);
  return [...chosen].sort((a, b) => a.utc.localeCompare(b.utc)).map((c) => ({ sha: c.sha, agent: agents.find((a) => a.id === c.who) }));
})();

const PORT = {
  DW: 720, DH: 1280, C: [360, 420], contract: true, fold: [76, 58], hero: [150, 116], ringR: 186, lr: 15, idW: 305, out: 260,
  cards: { x: 56, w: 608, y0: 350, gap: 12, pad: 18 },
  rows: { x: 56, w: 608, y0: 350, gap: 10, tick: 80, sha: 112, id: 252 },
  gate: { y: 760, x0: 96, x1: 596, post: 70, light: [622, 760], gap: 105 },
  frame: { w: 150, h: 94, start: [346, 480], stop: [346, 672], end: [346, 832] },
  slots: [
    { light: [250, 270], folder: [130, 270], id: { x: 64, y: 236, a: 'left', v: 'bottom' } },
    { light: [470, 270], folder: [590, 270], id: { x: 656, y: 236, a: 'right', v: 'bottom' }, repo: { x: 664, y: 324, a: 'right' } },
    { light: [470, 570], folder: [590, 570], id: { x: 656, y: 604, a: 'right', v: 'top' }, repo: { x: 664, y: 520, a: 'right' } },
    { light: [250, 570], folder: [130, 570], id: { x: 64, y: 604, a: 'left', v: 'top' }, repo: { x: 56, y: 520, a: 'left' } },
  ],
};
const LAND = {
  DW: 1280, DH: 720, C: [406, 270], contract: false, fold: [66, 50], hero: [120, 92], ringR: 117, lr: 14, idW: 247, out: 220,
  cards: { x: 700, w: 516, y0: 44, gap: 8, pad: 14 },
  rows: { x: 700, w: 516, y0: 48, gap: 8, tick: 724, sha: 754, id: 886 },
  gate: { y: 420, x0: 742, x1: 1164, post: 716, light: [1190, 420], gap: 90 },
  frame: { w: 130, h: 82, start: [953, 160], stop: [953, 330], end: [953, 452] },
  slots: [
    { light: [326, 185], folder: [326, 105], id: { x: 299, y: 150, a: 'right', v: 'top' } },
    { light: [486, 185], folder: [486, 105], id: { x: 512, y: 185, a: 'left', v: 'mid' }, repo: { x: 486, y: 56, a: 'center' } },
    { light: [486, 355], folder: [486, 435], id: { x: 512, y: 355, a: 'left', v: 'mid' }, repo: { x: 486, y: 480, a: 'center' } },
    { light: [326, 355], folder: [326, 435], id: { x: 299, y: 355, a: 'right', v: 'mid' }, repo: { x: 326, y: 480, a: 'center' } },
  ],
};
const AT = (i) => 0.3 + 0.9 * i; // arrival of agent i
const LIT = (i) => 4.7 + 0.6 * i; // its key card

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

  function draw(t, O) {
    const { C } = O, S = ctx;
    // ground: navy, slightly deeper at the edges
    const bg = S.createRadialGradient(O.DW / 2, O.DH * 0.38, 40, O.DW / 2, O.DH * 0.45, Math.max(O.DW, O.DH) * 0.8); bg.addColorStop(0, '#142750'); bg.addColorStop(0.55, NAVY); bg.addColorStop(1, '#0a1630');
    S.fillStyle = bg; S.fillRect(0, 0, O.DW, O.DH);
    // ring group transform (portrait contracts to the top once the key cards need the room)
    const k = O.contract ? sstep((t - 4.0) / 1.0) : 0, sc = lerp(1, 0.52, k), cy = lerp(C[1], 175, k), lsc = lerp(1, 0.8, k);
    const T = (p) => [C[0] + (p[0] - C[0]) * sc, cy + (p[1] - C[1]) * sc];
    const idFade = O.contract ? 1 - sstep((t - 4.0) / 0.5) : 1;
    const cc = [C[0], cy];
    // ring
    S.save(); S.strokeStyle = LINE; S.lineWidth = 2; S.setLineDash([3, 9]); S.globalAlpha = 0.9 * sstep(t / 0.6); S.beginPath(); S.arc(cc[0], cc[1], O.ringR * sc, 0, 7); S.stroke(); S.restore();
    // the cell's folder, the hero (pulses as each agent arrives)
    let pulse = 0; agents.forEach((a, i) => { const d = t - AT(i) - 0.7; if (d > 0 && d < 0.7) pulse = Math.max(pulse, Math.sin(d / 0.7 * Math.PI)); });
    folder(S, cc[0], cc[1], O.hero[0] * sc, O.hero[1] * sc, WHITE, 4 * (0.6 + sc * 0.4), 22 + pulse * 26, 0.28 + pulse * 0.25, false);
    // agents
    agents.forEach((a, i) => {
      const sl = O.slots[i], p = clamp((t - AT(i)) / 0.8), e = eOut(p), L = T(sl.light), dir = [sl.light[0] - C[0], sl.light[1] - C[1]], dl = Math.hypot(dir[0], dir[1]);
      const pos = [L[0] + dir[0] / dl * O.out * (1 - e) * sc, L[1] + dir[1] / dl * O.out * (1 - e) * sc];
      if (p <= 0) return;
      // spoke to the folder, and a streak while arriving
      S.save(); S.strokeStyle = a.col; S.globalAlpha = 0.22 * e; S.lineWidth = 2; S.beginPath(); S.moveTo(cc[0], cc[1]); S.lineTo(pos[0], pos[1]); S.stroke(); S.restore();
      if (p < 1) for (let q = 1; q < 6; q++) { const ee = eOut(clamp(p - q * 0.04)); S.globalAlpha = (1 - q / 6) * 0.5; S.fillStyle = a.col; S.beginPath(); S.arc(L[0] + dir[0] / dl * O.out * (1 - ee) * sc, L[1] + dir[1] / dl * O.out * (1 - ee) * sc, O.lr * 0.8 * lsc, 0, 7); S.fill(); } S.globalAlpha = 1;
      // key pulse
      const kp = (t - LIT(i) - 0.35) / 0.7; if (kp > 0 && kp < 1) { S.save(); S.strokeStyle = a.col; S.globalAlpha = 1 - kp; S.lineWidth = 3; S.beginPath(); S.arc(L[0], L[1], O.lr * lsc * (1.5 + kp * 3), 0, 7); S.stroke(); S.restore(); }
      light(S, pos[0], pos[1], O.lr * lsc, a.col, sstep(p * 2.5));
      // its own small folder, joined by a thin line
      const fp = clamp((t - AT(i) - 0.5) / 0.55), F = T(sl.folder);
      if (fp > 0) {
        const fw = O.fold[0] * sc, fh = O.fold[1] * sc, dx = F[0] - L[0], dy = F[1] - L[1], dd = Math.hypot(dx, dy), ux = dx / dd, uy = dy / dd;
        const edge = Math.abs(ux) > Math.abs(uy) ? fw / 2 : fh / 2, a0 = O.lr * lsc + 6, a1 = dd - edge - 4, e2 = eOut(Math.min(1, fp * 1.6));
        S.save(); S.strokeStyle = a.col; S.globalAlpha = 0.75; S.lineWidth = 2.5; S.beginPath(); S.moveTo(L[0] + ux * a0, L[1] + uy * a0); S.lineTo(L[0] + ux * lerp(a0, a1, e2), L[1] + uy * lerp(a0, a1, e2)); S.stroke(); S.restore();
        S.save(); S.globalAlpha = sstep((fp - 0.35) / 0.65); folder(S, F[0], F[1], fw, fh, a.repo ? WHITE : SEC, 3, a.repo ? 10 : 0, a.repo ? 0.22 : 0.06, !a.repo); S.restore();
      }
      // id beside the light, in its colour
      if (idFade > 0.01) {
        S.save(); S.globalAlpha = sstep((p - 0.4) / 0.4) * idFade; S.font = `28px ${MONO}`; S.fillStyle = a.col;
        const ls = wrap(S, a.id, O.idW), id = sl.id, ox = (O.contract ? (id.a === 'left' ? 0 : 0) : 0); textBlock(S, ls, id.x + ox, id.y, id.a, id.v, 33); S.restore();
      }
      // repository name, one at a time
      if (a.repo && sl.repo) {
        const ra = sstep((t - AT(i) - 0.65) / 0.2) * (1 - sstep((t - AT(i) - 1.65) / 0.25)) * idFade;
        if (ra > 0.01) { S.save(); S.globalAlpha = ra; S.font = `26px ${MONO}`; S.fillStyle = WHITE; let rx = sl.repo.x; const w = S.measureText(a.repo).width;
          if (sl.repo.a === 'center') { rx = clamp(rx - w / 2, 64, 690 - w); S.textAlign = 'left'; } else S.textAlign = sl.repo.a;
          S.textBaseline = 'middle'; S.fillText(a.repo, rx, sl.repo.y); S.restore(); }
      }
    });

    // 4-8 s: key cards (mint)
    const CB = O.cards; let y = CB.y0; const cardOut = 1 - sstep((t - 7.9) / 0.45);
    agents.forEach((a, i) => {
      S.font = `30px ${MONO}`; const lines = wrap(S, `site/keys/${a.id}.json`, CB.w - CB.pad * 2 - 12), h = lines.length * 36 + 40 + CB.pad, cy0 = y; y += h + CB.gap;
      const p = clamp((t - LIT(i) - 0.35) / 0.4), al = eOut(p) * cardOut; if (p <= 0 || cardOut <= 0) return;
      const L = T(O.slots[i].light), tp = clamp((t - LIT(i)) / 0.4);
      if (tp < 1) dotTrail(S, L, [CB.x + 10, cy0 + h / 2], tp, a.col, 7);
      const x = CB.x + 40 * (1 - eOut(p)) - (1 - cardOut) * 20;
      S.save(); S.globalAlpha = al; S.shadowColor = MINT; S.shadowBlur = 14 + 20 * (1 - p); rr(S, x, cy0, CB.w, h, 12); S.fillStyle = PANEL; S.fill(); S.shadowBlur = 0; S.strokeStyle = MINT; S.lineWidth = 2.5; S.stroke();
      S.fillStyle = a.col; rr(S, x + 1, cy0 + 12, 6, h - 24, 3); S.fill();
      S.font = `30px ${MONO}`; S.fillStyle = WHITE; textBlock(S, lines, x + CB.pad + 12, cy0 + CB.pad / 2 + 4, 'left', 'top', 36);
      S.font = `26px ${MONO}`; S.fillStyle = MINT; S.textAlign = 'left'; S.textBaseline = 'middle'; S.fillText(a.fp, x + CB.pad + 12, cy0 + h - CB.pad / 2 - 20); S.restore();
    });

    // 8-12 s: real commits, newest at the bottom, a mint tick for signed
    const RB = O.rows; let ry = RB.y0;
    commits.forEach((c, j) => {
      S.font = `28px ${MONO}`; const lines = wrap(S, c.agent.id, RB.w - (RB.id - RB.x) - 12), h = lines.length * 34 + 18, y0 = ry; ry += h + RB.gap;
      const r0 = 8.2 + 0.65 * j, p = clamp((t - r0) / 0.4), ex = 1 - sstep((t - 11.45 - 0.08 * j) / 0.5), al = eOut(p) * ex; if (al <= 0.01) return;
      const x = RB.x + 50 * (1 - eOut(p)); S.save(); S.globalAlpha = al; rr(S, x, y0, RB.w, h, 10); S.fillStyle = 'rgba(22,41,79,0.92)'; S.fill(); S.strokeStyle = LINE; S.lineWidth = 2; S.stroke();
      S.fillStyle = c.agent.col; rr(S, x + 1, y0 + 10, 6, h - 20, 3); S.fill();
      S.strokeStyle = MINT; S.lineWidth = 4; S.lineCap = 'round'; S.lineJoin = 'round'; S.shadowColor = MINT; S.shadowBlur = 8; tickPath(S, x + (RB.tick - RB.x), y0 + h / 2, 24, sstep((t - r0 - 0.2) / 0.3)); S.shadowBlur = 0;
      S.font = `28px ${MONO}`; S.textAlign = 'left'; S.textBaseline = 'middle'; S.fillStyle = SEC; S.fillText(c.sha, x + (RB.sha - RB.x), y0 + h / 2);
      S.fillStyle = c.agent.col; textBlock(S, lines, x + (RB.id - RB.x), y0 + h / 2, 'left', 'mid', 34); S.restore();
    });

    // 12-16 s: the draft goes to a gate; only the person's light opens it
    const G = O.gate, F = O.frame, ga = sstep((t - 11.7) / 0.6);
    const gx = (G.x0 + G.x1) / 2, gap = G.gap * sstep((t - 14.6) / 0.5);
    let fy = F.start[1], fa = sstep((t - 12.2) / 0.35);
    if (t > 12.5) fy = lerp(F.start[1], F.stop[1], eOut((t - 12.5) / 1.1));
    if (t > 14.9) fy = lerp(F.stop[1], F.end[1], eIn((t - 14.9) / 1.1));
    // sparks: the agents draft
    agents.forEach((a, i) => { const q = (t - (11.9 + 0.18 * i)) / 0.55; if (q > 0 && q < 1) dotTrail(S, T(O.slots[i].light), [gx, F.start[1]], q, a.col, 7); });
    // gate
    S.save(); S.globalAlpha = ga; S.strokeStyle = SEC; S.lineWidth = 7; S.lineCap = 'round';
    S.beginPath(); S.moveTo(G.x0, G.y); S.lineTo(gx - gap, G.y); S.moveTo(gx + gap, G.y); S.lineTo(G.x1, G.y); S.stroke();
    S.fillStyle = SEC; rr(S, G.post - 7, G.y - 30, 14, 60, 5); S.fill();
    const lit = sstep((t - 13.8) / 0.4), lp = G.light;
    if (lit > 0) { S.globalAlpha = ga * lit; S.fillStyle = AMBER; S.beginPath(); S.arc(lp[0], lp[1], 22, 0, 7); S.fill(); S.globalAlpha = ga; } else { S.strokeStyle = SEC; S.lineWidth = 3; S.setLineDash([5, 6]); S.beginPath(); S.arc(lp[0], lp[1], 22, 0, 7); S.stroke(); S.setLineDash([]); }
    const ring = (t - 13.8) / 0.8; if (ring > 0 && ring < 1) { S.strokeStyle = AMBER; S.globalAlpha = ga * (1 - ring); S.lineWidth = 3; S.beginPath(); S.arc(lp[0], lp[1], 22 * (1 + ring * 1.6), 0, 7); S.stroke(); }
    S.restore();
    const tp = clamp((t - 14.25) / 0.35); if (tp > 0) { S.save(); S.strokeStyle = NAVY; S.lineWidth = 5; S.lineCap = 'round'; S.lineJoin = 'round'; tickPath(S, lp[0], lp[1] + 1, 26, tp); S.restore(); }
    // the film frame
    if (fa > 0.01) {
      const fw = F.w, fh = F.h, approved = sstep((t - 14.3) / 0.4), sz = lerp(0.7, 1, eOut((t - 12.2) / 0.4));
      S.save(); S.translate(gx, fy); S.scale(sz, sz); S.globalAlpha = fa;
      S.shadowColor = WHITE; S.shadowBlur = 8 + 10 * approved; rr(S, -fw / 2, -fh / 2, fw, fh, 10); S.fillStyle = PANEL; S.fill(); S.strokeStyle = approved > 0.5 ? WHITE : SEC; S.lineWidth = 3; S.stroke(); S.shadowBlur = 0;
      S.fillStyle = LINE; for (let h = 0; h < 6; h++) { const hx = -fw / 2 + 14 + h * ((fw - 28 - 8) / 5); rr(S, hx, -fh / 2 + 6, 8, 8, 2); S.fill(); rr(S, hx, fh / 2 - 14, 8, 8, 2); S.fill(); }
      folder(S, 0, 0, fw * 0.42, fh * 0.42, WHITE, 2.5, 8, 0.25, false);
      agents.forEach((a, i) => { S.fillStyle = a.col; S.beginPath(); S.arc(-fw / 2 + 26 + i * 14, fh / 2 - 26, 4.5, 0, 7); S.fill(); });
      S.restore();
    }
  }

  const stillT = 14.0;
  return {
    render(t, w, h) {
      if (renderer.domElement.width !== w || renderer.domElement.height !== h) renderer.setSize(w, h, false);
      const O = h > w ? PORT : LAND; cv.width = O.DW; cv.height = O.DH;
      draw(reduced ? stillT : clamp(t, 0, meta.seconds), O);
      tex.needsUpdate = true; renderer.render(scene, cam);
    },
    dispose() { tex.dispose(); mat.dispose(); quad.geometry.dispose(); renderer.dispose(); },
  };
}
