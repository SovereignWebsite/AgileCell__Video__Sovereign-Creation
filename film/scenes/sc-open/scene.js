// The frame of the film: the cover and hook, the end card and the credits, in one scene of 30.3 s (the film plays it as
// three slices: 0 to 13.4, 13.4 to 26.3, 26.3 to 30.3). The cell's folder is the hero, drawn with the shared object kit (../sc-kit/kit.js).
// Cover: the title "Sovereign Website" and "A website that is yours to keep." over the cell's folder (signed, tab "Sovereign-Creation"), which holds the heading
// "AI agent team" and three agent lights (roles, then the real ids); a smaller cooler copy of it sits beside it with a dotted
// trail (the fork). At "a folder you control" the folder opens on its real sheets; at "move anywhere" the copy leaves again.
// The end card holds the folder small and signed; the credits follow. Everything is drawn on one 2D canvas in design pixels
// (720x1280 or 1280x720, one layout each) and shown on a full-screen quad under an orthographic camera.
// v0.10: beats retimed to the measured word times (ids on "own" 1.95, glide on "files" 3.15, open on "folder" 6.94, copy leaves
// on "move" 8.84, rented things on "no servers" 11.54; end card: sub on "Your work" 15.65, address on "Copy" 19.86, /llms.txt on "ask" 21.16).
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0.
import { DATA } from '../sc-data/data.js';
import * as K from '../sc-kit/kit.js';

export const meta = {
  id: 'sc-open',
  title: 'Yours to keep: cover, end card and credits',
  beat: 'A website that is yours to keep: one signed folder holds the agent team, a copy of it sits beside it, the folder opens on its files, and the copy moves away. Then the end card and the credits.',
  seconds: 30.3,
  sources: [{ title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation' }],
};

// The cover's headline: the value proposition, two lines, the word "yours" in amber (the one amber word).
const HEADLINE = ['A website that is', 'yours to keep.'];
// The cover's title above it, the largest text on the frame (the owner: "we should have sovereign website quite big there").
const TITLE = 'Sovereign Website';
// HEADLINE_OLD = ['No servers.', 'No database.', 'Yours to keep.']  (the earlier three-line cover, for a comparison frame)

const FONT = K.FONT, MONO = K.MONO, C = K.C, SEC = C.sec;
const AGENT_COLS = [C.sky, C.lilac, C.rose, C.sand, C.sky];
const cell = DATA.this_cell, ADDR = cell.address, IDS = cell.keys.map((k) => k.agent.split('@')[0]);
const FILES = cell.files.filter((f) => !f.endsWith('/')).slice(0, 4);
const TAB = 'Sovereign-Creation';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => sstep((t - a) / (b - a));

// design pixels. cov: main folder at frame 0 (c0), eased (c1, portrait only), middle (mid); copy offsets; end/cred poses and text.
// v0.12 cover (cl-1.design): title and headline y are alphabetic baselines; title 700, letter-spacing 0, leading about 1.09; headline 600
// with "yours" 700; the opening folder is shorter (no JSON lines, closed) and the copy smaller (cw0, ch0 at off0) so nothing sits below y 880.
const LAY = {
  port: { DW: 720, DH: 1280, line: 896,
    title: { x: 360, y: [364, 460], lines: ['Sovereign', 'Website'], size: 88, maxW: 608 }, head: { x: 360, y: [536], size: 38, al: 'c', maxW: 608, lines: ['A website that is yours to keep.'] },
    c0: [290, 713.5, 420, 281], c1: [290, 713.5, 420, 281], cut: [1, 52], pitch: 54, tR: 24, mid: [285, 545, 430, 295], cw: 140, ch: 96, off: [302, 72], rest2: [300, 115], cw0: 110, ch0: 76, off0: [293, 90.5],
    rent: [['dashboard', 230, 190, 200, 11.3], ['server', 230, 470, 246, 11.6], ['database', 130, 585, 652, 11.8]],
    end: { f: [360, 233, 240, 110], head: [360, 347], sub: [360, 430, 36], addr: [[360, 535], [360, 577]], llms: [360, 645], src: [360, 705], split: true },
    cred: { f: [360, 225, 180, 100], title: [[360, 330], [360, 374]], ids: [90, 440, 54], voice: [360, 720], src: [[360, 770], [360, 806]], al: 'c', srcSplit: true } },
  land: { DW: 1280, DH: 720, line: 504,
    title: { x: 64, y: [186, 295], lines: ['Sovereign', 'Website'], size: 100, maxW: 600 }, head: { x: 64, y: [380, 440], size: 48, al: 'l', maxW: 600 },
    c0: [880, 325, 410, 310], c1: [880, 325, 410, 310], mid: [640, 255, 410, 310], cw: 128, ch: 90, off: [270, 120], rest2: [290, 120], cw0: 128, ch0: 90, off0: [270, 120],
    rent: [['dashboard', 230, 245, 185, 11.3], ['server', 230, 1035, 430, 11.6], ['database', 130, 245, 430, 11.8]],
    end: { f: [640, 130, 200, 100], head: [640, 300], sub: [640, 362, 36], addr: [[640, 414]], llms: [640, 452], src: [640, 488], split: false },
    cred: { f: [220, 290, 300, 170], title: [[440, 150]], ids: [470, 215, 50], voice: [440, 440], src: [[440, 485]], al: 'l', srcSplit: false } },
};

function txt(ctx, s, x, y, size, col, o = {}) {
  ctx.font = `${o.w || 400} ${size}px ${o.mono ? K.MONO : FONT}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  const a = ctx.globalAlpha; ctx.globalAlpha = a * (o.a ?? 1); ctx.fillText(s, x, y); ctx.globalAlpha = a;
}
// a headline line with the word "yours" (or "Yours") in amber
function headLine(ctx, s, x, y, size, al, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const m = s.match(/^(.*?)(\b[Yy]ours\b)(.*)$/), parts = m ? [[m[1], C.text], [m[2], C.amber], [m[3], C.text]] : [[s, C.text]];
  const tot = parts.reduce((n, p) => n + ctx.measureText(p[0]).width, 0); let px = al === 'c' ? x - tot / 2 : x;
  for (const [str, col] of parts) { ctx.fillStyle = col; ctx.fillText(str, px, y); px += ctx.measureText(str).width; }
  ctx.restore();
}
// the cover's headline line (v0.12): alphabetic baseline, weight 600, the word "yours" 700 in amber, letter-spacing 0
// the opening folder, shortened without scaling (v0.12): the kit sets the front at 0.36 of the height, so the cover draws the
// folder twice and drops `cut` px of the back panel's inner area just under the sheet name (row S below the top): the part above
// row S is drawn `cut` px lower, the rest stays. The cut runs across plain paper and the straight sides only; it eases to 0 by 4.1 s.
// cs = [a, S]: the kept part restarts a px above the front's top edge; k scales the cut (1 at the opening, 0 from 4.1 s).
function folderCut(ctx, cs, k, o) {
  if (!cs) return K.drawFolder(ctx, o);
  const T0 = Math.round(o.y - o.h / 2), fT = Math.round(T0 + o.h * (0.36 + 0.27 * (o.open || 0))), cut = Math.round((fT - cs[0] - T0 - cs[1]) * k);
  if (cut < 1) return K.drawFolder(ctx, o);
  const Ys = fT - cs[0], BIG = 1e4; // the seam stays put, so as the cut eases out the sheet slides up from behind it
  ctx.save(); ctx.beginPath(); ctx.rect(-BIG, Ys, 2 * BIG, 2 * BIG); ctx.clip(); const b = K.drawFolder(ctx, o); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-BIG, -BIG, 2 * BIG, BIG + Ys); ctx.clip(); ctx.translate(0, cut); K.drawFolder(ctx, o); ctx.restore();
  const ao = ctx.createLinearGradient(0, fT - 18, 0, fT); ao.addColorStop(0, 'rgba(4,10,26,0)'); ao.addColorStop(1, 'rgba(4,10,26,0.5)'); // the kit's shade above the front, which the cut removed
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.fillStyle = ao; ctx.fillRect(b.left + 8, fT - 18, o.w - 16, Ys - (fT - 18)); ctx.restore();
  return { ...b, top: b.top + cut };
}
function coverLine(ctx, s, x, y, size, al) {
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  const m = s.match(/^(.*?)(\b[Yy]ours\b)(.*)$/), parts = m ? [[m[1], C.text, 600], [m[2], C.amber, 700], [m[3], C.text, 600]] : [[s, C.text, 600]];
  const wd = (p) => { ctx.font = `${p[2]} ${size}px ${FONT}`; return ctx.measureText(p[0]).width; };
  const tot = parts.reduce((n, p) => n + wd(p), 0); let px = al === 'c' ? x - tot / 2 : x;
  for (const p of parts) { const w = wd(p); ctx.fillStyle = p[1]; ctx.fillText(p[0], px, y); px += w; }
  ctx.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2);
  scene.add(new THREE.Mesh(geo, mat));

  function draw(t, w, h) {
    if (t > 22.3 && t < 26.3) t = 22.3; // the end card holds still and complete from 22.3 s to the end of its slice
    const port = h > w, L = port ? LAY.port : LAY.land, k = w / L.DW;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h); ctx.setTransform(k, 0, 0, k, 0, 0);
    const DW = L.DW, DH = L.DH, gm = sstep((t - 0.6) / 1.2); // gentle motion: zero until 0.6 s, so frame 0 holds
    ctx.fillStyle = C.ground; ctx.fillRect(0, 0, DW, DH);

    // ---- poses
    const tE = seg(t, 13.0, 13.4), tM = seg(t, 3.0, 4.1), uP = port ? seg(t, 0, 0.5) : 0, isC = t >= 26.3;
    const lm = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
    let P = lm(L.c0, L.c1, uP); P = lm(P, L.mid, tM); P = lm(P, L.end.f, tE); if (isC) P = L.cred.f.slice();
    const bob = Math.sin(t * 0.9) * 4 * gm * (1 - tE) * (port ? lerp(-1, 1, tM) : 1); // portrait cover: the bob lifts, so the opening stays above y 880
    const opCover = lerp(0.25, 0.6, seg(t, 6.75, 8.25)) * (port ? seg(t, 3.0, 4.1) : 1), op = isC ? 0 : opCover * (1 - tE);
    const coverA = 1 - tE;
    const [cx, cy0, fw, fh] = P, cy = cy0 + bob;
    const light = ctx.createRadialGradient(cx, cy, 20, cx, cy, DH * 0.42);
    light.addColorStop(0, `rgba(255,255,255,${0.07 + 0.02 * Math.sin(t * 1.3) * gm})`); light.addColorStop(0.5, 'rgba(70,120,130,0.04)'); light.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = light; ctx.fillRect(0, 0, DW, DH);
    const vg = ctx.createRadialGradient(DW / 2, DH / 2, Math.min(DW, DH) * 0.45, DW / 2, DH / 2, Math.max(DW, DH) * 0.75); vg.addColorStop(0, 'rgba(8,16,36,0)'); vg.addColorStop(1, 'rgba(8,16,36,0.5)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, DW, DH);

    // ---- the hero folder (the cell's own, signed). On the cover it has the tab "Sovereign-Creation"; later it is small and plain.
    const coverish = !isC && t < 13.0, small = fw < 330;
    const bounds = folderCut(ctx, port && L.cut ? L.cut : null, 1 - tM, { x: cx, y: cy, w: fw, h: fh, label: coverish && !small ? TAB : '', sheets: small ? [] : FILES, lines: small ? [] : ['{', '  "cell": "' + cell.repo.split('/')[1] + '",', '  "title": "Sovereign creation",'], open: op, signed: true, tone: 'main', seal: 'front', plate: false, detail: fw < 160 ? 'low' : 'full', alpha: 1 });
    const frontTop = Math.round(cy - fh / 2 + fh * (0.36 + 0.27 * op)), nA0 = (1 - seg(t, 3.6, 4.1)) * coverA * (isC ? 0 : 1);

    // ---- inside the folder: "AI agent team" and the three lights, first as roles, then as the real ids
    if (nA0 > 0.001 && fw > 330) {
      ctx.save(); ctx.globalAlpha = nA0;
      const rows = [['designer', 'cl-1.design', 1], ['critic', 'cl-1.critic', 2], ['writer', 'cl-1.writer', 3]], R = 6, pr = port && L.pitch ? L.pitch : Math.max(46, K.lightPitch(R));
      const roleA = 1 - seg(t, 1.75, 2.15), idA = seg(t, 2.15, 2.55), ro = R * 3.3, B0 = Math.round(cy - fh / 2) + fh, yc = (frontTop + B0) / 2;
      const y0 = port ? yc - pr : frontTop + 36, lx = port ? cx - fw / 2 + 8 + 6 + ro : cx - fw / 2 + 8 + 20 + ro;
      if (port) { ctx.font = `700 28px ${FONT}`; const tx = cx + fw / 2 - 8 - (L.tR || 14) - ctx.measureText('AI agent').width;
        txt(ctx, 'AI agent', tx, yc - 32, 28, C.text, { w: 700, al: 'left' }); txt(ctx, 'team', tx, yc + 2, 28, C.text, { w: 700, al: 'left' }); }
      else { txt(ctx, 'AI agent', cx + fw / 2 - 8 - 20 - 62, frontTop + 52, 28, C.text, { w: 700 }); txt(ctx, 'team', cx + fw / 2 - 8 - 20 - 62, frontTop + 86, 28, C.text, { w: 700 }); }
      rows.forEach(([role, id, ci], i) => {
        const col = AGENT_COLS[IDS.indexOf(id)] ?? AGENT_COLS[ci], y = y0 + i * pr, pulse = 0.45 + 0.4 * Math.sin(t * 2.2 + i * 1.3) * gm, ph = t * 0.5 * gm + i;
        if (roleA > 0.001) K.drawLight(ctx, { x: lx, y, r: R, color: col, name: role, alpha: roleA, pulse, phase: ph, nameSize: 24 });
        if (idA > 0.001) K.drawLight(ctx, { x: lx, y, r: R, color: col, name: id, alpha: idA, pulse, phase: ph, nameSize: 24 });
      });
      ctx.restore();
    }

    // ---- the copy: smaller, cooler, with its own tab; a dotted trail runs to it from the folder
    let cA = 0, ccx = 0, ccy = 0;
    const rest1 = [cx + L.off0[0], cy + L.off0[1]];
    if (t < 8.6) { cA = 1 - seg(t, 2.3, 2.8); ccx = rest1[0] + Math.sin(t * 0.8) * 3 * gm + gm * 3; ccy = rest1[1] + Math.sin(t * 0.6 + 1) * 3 * gm; }
    else { const q = seg(t, 8.6, 11.1); cA = sstep((t - 8.6) / 0.5); const r2 = [cx + L.rest2[0], cy + L.rest2[1]], b0 = [cx + fw / 2 + 70, cy + 95];
      ccx = lerp(b0[0], r2[0], q) + gm * 2; ccy = lerp(b0[1], r2[1], q) + Math.sin(t * 0.8) * 3; }
    cA *= (1 - seg(t, 10.6, 11.2)); if (isC) cA = 0;
    if (cA > 0.001) {
      const trailA = cA * (t < 8.6 ? 1 : seg(t, 9.0, 10.2));
      const early = t < 8.6, cw = early ? L.cw0 : L.cw, ch = early ? L.ch0 : L.ch;
      if (trailA > 0.01) { if (early && port) K.drawTrail(ctx, { x1: bounds.right + 3, y1: ccy - 6, x2: ccx - cw / 2 - 3, y2: ccy - 6, color: C.cool, alpha: trailA * 0.95, phase: t * 0.8 * gm });
        else K.drawTrail(ctx, { x1: bounds.right - 8, y1: cy - fh * 0.22, x2: ccx, y2: ccy - ch / 2 - 18, color: C.cool, alpha: trailA * 0.95, phase: t * 0.8 * gm }); }
      K.drawFolder(ctx, { x: ccx, y: ccy, w: cw, h: ch, sheets: FILES, tone: 'copy', detail: 'low', alpha: cA });
    }

    // ---- "no servers to rent" (no@11.54, servers@11.84, rent@12.34, measured): the rented things stand round the folder, each fully in view and
    // named in secondary text; they come in one by one (11.3 to 12.0 s), hold solid to 13.1 s, then dissolve by the cut at 13.4 s. Faded grey, shapes only.
    const rF = seg(t, 13.1, 13.4); // held to the cut (cl-1.design, v0.9 round)
    if (!isC && t > 11.2 && t < 13.4) {
      L.rent.forEach(([kind, rw, rx, ry, t0]) => {
        const rA = seg(t, t0, t0 + 0.2); if (rA < 0.001) return;
        const b = K.drawRented(ctx, { x: rx, y: ry, w: rw, kind, fade: rF, alpha: rA });
        txt(ctx, kind, rx, b.bottom + 26, 24, SEC, { a: rA * (1 - rF) });
      });
    }

    // ---- cover title and headline: complete at 0, hold to 2.5 s, gone together by 3.0 s (the folder glides up on "Its files", 3.15 s)
    const hA = 1 - seg(t, 2.5, 3.0), hy = -seg(t, 2.5, 3.0) * 16;
    if (hA > 0.001) {
      const H = L.head; ctx.save(); ctx.globalAlpha = hA; ctx.translate(0, hy);
      ctx.font = `700 ${H.size}px ${FONT}`; const fit = Math.min(1, H.maxW / Math.max(...(H.lines || HEADLINE).map((s) => ctx.measureText(s).width))), size = Math.round(H.size * fit);
      (H.lines || HEADLINE).forEach((s, i) => coverLine(ctx, s, H.x, H.y[i], size, H.al));
      const T = L.title; ctx.font = `700 ${T.size}px ${FONT}`; const tSize = Math.round(T.size * Math.min(1, T.maxW / Math.max(...T.lines.map((s) => ctx.measureText(s).width))));
      ctx.font = `700 ${tSize}px ${FONT}`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = H.al === 'c' ? 'center' : 'left'; ctx.fillStyle = C.text; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      T.lines.forEach((s, i) => ctx.fillText(s, T.x, T.y[i]));
      ctx.restore();
    }

    // ---- end card (11 to 20): the small signed folder, and the way in
    const eIn = (a, b) => seg(t, a, b), eOut = isC ? 0 : 1;
    if (t > 13.3 && eOut > 0.001) {
      const e = L.end, ctr = e.head[0], calm = seg(t, 19, 20.5);
      for (let i = 0; i < 2; i++) {
        const u = (((t * 0.2 + i * 0.5) % 1) + 1) % 1, amp = (1 - calm * 0.85) * eIn(13.8, 14.6), rw = e.f[2] * (0.7 + 0.7 * u), rh = e.f[3] * (0.7 + 0.7 * u);
        ctx.save(); ctx.globalAlpha = 0.25 * (1 - u) * amp; ctx.strokeStyle = C.white; ctx.lineWidth = 2; K.roundRect(ctx, e.f[0] - rw / 2, e.f[1] - rh / 2, rw, rh, 20); ctx.stroke(); ctx.restore();
      }
      const a1 = eIn(13.5, 14.0); ctx.save(); ctx.translate(0, (1 - a1) * 14); headLine(ctx, 'Yours to keep.', ctr, e.head[1], 80, 'c', a1); ctx.restore();
      const a2 = eIn(15.45, 15.85); ctx.save(); ctx.globalAlpha *= a2; ctx.translate(0, (1 - a2) * 12);
      if (port) { txt(ctx, 'An open way to run teams', e.sub[0], e.sub[1], 36, C.text); txt(ctx, 'of people and AI agents', e.sub[0], e.sub[1] + 46, 36, C.text); }
      else txt(ctx, 'An open way to run teams of people and AI agents', e.sub[0], e.sub[1], 36, C.text);
      ctx.restore();
      const a3 = eIn(19.65, 20.05); ctx.save(); ctx.globalAlpha *= a3; ctx.translate(0, (1 - a3) * 10);
      if (e.split) { const i = ADDR.indexOf('.video') + 6; txt(ctx, ADDR.slice(0, i), e.addr[0][0], e.addr[0][1], 30, C.text, { mono: 1 }); txt(ctx, ADDR.slice(i), e.addr[1][0], e.addr[1][1], 30, C.text, { mono: 1 }); }
      else txt(ctx, ADDR, e.addr[0][0], e.addr[0][1], 30, C.text, { mono: 1 });
      ctx.restore();
      const a4 = eIn(20.95, 21.25); ctx.save(); ctx.globalAlpha *= a4; ctx.translate(0, (1 - a4) * 10); txt(ctx, '/llms.txt', e.llms[0], e.llms[1], 30, C.text, { mono: 1 }); ctx.restore();
      const a5 = eIn(21.05, 21.35); ctx.save(); ctx.globalAlpha *= a5 * 0.75; txt(ctx, 'Sources: film/claims.md', e.src[0], e.src[1], 26, C.text); ctx.restore();
    }

    // ---- credits (20 to 25): the ids as lights, a clean left-aligned block
    if (isC) {
      const c = L.cred, al = c.al === 'c' ? 'center' : 'left';
      const a1 = seg(t, 26.4, 27.0); ctx.save(); ctx.globalAlpha = a1; ctx.translate(0, (1 - a1) * 12);
      if (port) { txt(ctx, 'Made by AI agents,', c.title[0][0], c.title[0][1], 36, C.text, { w: 700 }); txt(ctx, 'approved by people', c.title[1][0], c.title[1][1], 36, C.text, { w: 700 }); }
      else txt(ctx, 'Made by AI agents, approved by people', c.title[0][0], c.title[0][1], 36, C.text, { w: 700, al: 'left' });
      ctx.restore();
      const bx = c.ids[0];
      IDS.forEach((id, i) => {
        const a = seg(t, 26.9 + i * 0.25, 27.4 + i * 0.25), y = c.ids[1] + i * c.ids[2];
        ctx.save(); ctx.translate(0, (1 - a) * 8);
        K.drawLight(ctx, { x: bx, y, r: 8, color: AGENT_COLS[i % AGENT_COLS.length], alpha: a, pulse: 0.45 + 0.35 * Math.sin(t * 2 + i * 1.3), phase: t * 0.5 + i });
        ctx.globalAlpha = a; txt(ctx, id, bx + 36, y, 24, C.text, { mono: 1, al: 'left' }); ctx.restore();
      });
      const a5 = seg(t, 28.3, 28.8); ctx.save(); ctx.globalAlpha = a5; ctx.translate(0, (1 - a5) * 8);
      txt(ctx, 'Drawn in code', c.voice[0], c.voice[1], 28, SEC, { al });
      if (c.srcSplit) { txt(ctx, 'Sources: film/claims.md', c.src[0][0], c.src[0][1], 28, SEC); txt(ctx, "in the cell's repository", c.src[1][0], c.src[1][1], 28, SEC); }
      else txt(ctx, "Sources: film/claims.md in the cell's repository", c.src[0][0], c.src[0][1], 28, SEC, { al: 'left' });
      ctx.restore();
    }
  }

  return {
    render(t, w, h) {
      if (reduced) t = 0;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; renderer.setSize(w, h, false); }
      draw(t, w, h); tex.needsUpdate = true; renderer.render(scene, camera);
    },
    dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); },
  };
}
