// The frame of "Yours to keep": the cover and hook, the end card and the credits, in one scene of 25 s (the film plays
// it as three slices: 0 to 11, 11 to 20, 20 to 25). The cell's folder is the hero. On the cover it sends out a film
// frame, a web page and a key card showing a real signing fingerprint, and a cooler copy of the folder drifts away with
// history lines behind it (the fork). Then everything settles back in and the folder opens, ready for the next scene.
// The end card holds the folder as an empty outline; the credits follow. Everything is drawn on one 2D canvas in design
// pixels (720x1280 or 1280x720, one layout each) and shown on a full-screen quad under an orthographic camera.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0.
import { DATA } from '../sc-data/data.js';

export const meta = {
  id: 'sc-open',
  title: 'Yours to keep: cover, end card and credits',
  beat: 'One folder sends out a film, a page and a signed key, and a copy of it drifts away: the fork. Then the empty folder and the address; then the credits.',
  seconds: 25,
  sources: [{ title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation' }],
};

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif', MONO = 'ui-monospace, Menlo, Consolas, monospace';
const SEC = '#9aa7bd';
const C = { navy: '#0f1e3d', panel: '#16294d', line: '#3a4a6b', white: '#ffffff', dim: '#b8c4d9', mint: '#86c9a6', amber: '#ffc857', cool: '#9db4d6' };
const AGENT_COLS = ['#8fb8ff', '#b9a7ff', '#f2a0c0', '#d9c7a0', '#8fb8ff', '#b9a7ff'];
const K0 = DATA.this_cell.keys[0], FP = K0.signing.replace('sha256:', '').slice(0, 16), ADDR = DATA.this_cell.address;
const IDS = DATA.this_cell.keys.map((k) => k.agent.split('@')[0]);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => sstep((t - a) / (b - a));

// design pixels. cov: folder centre, scale, fork centre; head: headline; end/cred: poses and text positions.
const LAY = {
  port: { DW: 720, DH: 1280, line: 896,
    cov: { f: [260, 765], s: 1.357, asp: 1.158, fs: 0.643, off: [301, 53], off2: [210, 235], mid: [360, 525], head: { x: 360, y: [335, 425, 515], size: 80, al: 'c' } },
    end: { f: [360, 205], s: 0.72, head: [360, 347], sub: [360, 430, 36, 620], addr: [[360, 535], [360, 577]], llms: [360, 645], src: [360, 705], split: true },
    cred: { f: [360, 245], s: 0.62, title: [[360, 380], [360, 426]], ids: [360, 500, 44], voice: [360, 745], src: [[360, 800], [360, 838]], al: 'c', srcSplit: true } },
  land: { DW: 1280, DH: 720, line: 504,
    cov: { f: [900, 275], s: 1.7, asp: 0.924, fs: 0.643, off: [220, 145], off2: [220, 150], mid: [640, 235], head: { x: 64, y: [100, 192, 284], size: 76, al: 'l' } },
    end: { f: [640, 138], s: 0.68, head: [640, 300], sub: [640, 362, 36, 1100], addr: [[640, 414]], llms: [640, 452], src: [640, 488], split: false },
    cred: { f: [220, 300], s: 0.95, title: [[440, 150]], ids: [440, 205, 36], voice: [440, 395], src: [[440, 435]], al: 'l', srcSplit: false } },
};

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, size, col, o = {}) {
  ctx.font = `${o.w || 400} ${size}px ${o.mono ? MONO : FONT}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  ctx.globalAlpha = (o.a ?? 1) * ctx.globalAlpha; ctx.fillText(s, x, y); ctx.globalAlpha = ctx.globalAlpha / Math.max(o.a ?? 1, 1e-6);
}
// the headline line "Yours to keep." with only Yours in amber
function yours(ctx, x, y, size, al, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const w1 = ctx.measureText('Yours').width, w2 = ctx.measureText(' to keep.').width, tot = w1 + w2, x0 = al === 'c' ? x - tot / 2 : x;
  ctx.fillStyle = C.amber; ctx.fillText('Yours', x0, y); ctx.fillStyle = C.white; ctx.fillText(' to keep.', x0 + w1, y); ctx.restore();
}

// the folder: back with tab, an inner glow, the front panel that opens a little. fill 0..1 (1 = solid panel, 0 = outline only)
// x, y centre; s width scale (w = 280 s); sy height scale (h = 210 sy)
function geom(f) {
  const sy = f.sy ?? f.s, w = 280 * f.s, h = 210 * sy, X = f.x - w / 2, Y = f.y - h / 2, tab = f.tabh ?? 34 * sy, r = Math.min(26, 22 * Math.min(f.s, sy)), lw = 4 * Math.min(f.s, sy, 1.2) + 1;
  const top = Y + tab + 26 * sy + f.open * 30 * sy, ex = f.open * 9 * Math.min(f.s, sy);
  return { w, h, X, Y, tab, r, lw, top, ex, tabw: f.tabw ?? w * 0.4 };
}
function folderBack(ctx, k, f) {
  const { col, fill, open, a } = f, { w, h, X, Y, tab, r, lw, tabw } = geom(f);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 26 * k * (0.5 + 0.5 * f.glow);
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(X, Y + tab, w, h - tab, r); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y + tab + 1); ctx.lineTo(X, Y + r); ctx.arcTo(X, Y, X + r, Y, r); ctx.lineTo(X + tabw - r, Y); ctx.arcTo(X + tabw, Y, X + tabw, Y + r, r); ctx.lineTo(X + tabw, Y + tab + 1); ctx.stroke();
  ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill(); ctx.restore();
  ctx.shadowBlur = 0;
  const g = ctx.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, `rgba(255,255,255,${0.10 + 0.20 * open + 0.1 * f.glow})`); g.addColorStop(1, 'rgba(255,255,255,0.03)');
  ctx.fillStyle = g; rr(ctx, X, Y + tab, w, h - tab, r); ctx.fill();
  if (fill > 0) { ctx.globalAlpha *= fill; ctx.fillStyle = C.panel; rr(ctx, X + 2, Y + tab + 2, w - 4, h - tab - 4, r); ctx.fill(); ctx.fillStyle = g; rr(ctx, X, Y + tab, w, h - tab, r); ctx.fill(); }
  ctx.restore();
}
function bodyPath(ctx, f) { const { w, h, X, Y, r, top, ex } = geom(f); ctx.beginPath(); ctx.roundRect(X - ex, top, w + 2 * ex, Y + h - top, [r, r, r, r]); }
function folderFront(ctx, k, f) {
  const { col, fill, a } = f, { w, X, top, lw } = geom(f), sy = f.sy ?? f.s;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  if (fill > 0.001) { ctx.save(); ctx.globalAlpha *= fill; bodyPath(ctx, f); ctx.fillStyle = C.panel; ctx.fill(); ctx.restore(); }
  const g = ctx.createLinearGradient(0, top, 0, top + 210 * sy); g.addColorStop(0, `rgba(255,255,255,${0.20 + 0.1 * f.glow})`); g.addColorStop(1, 'rgba(255,255,255,0.04)');
  bodyPath(ctx, f); ctx.fillStyle = g; ctx.fill();
  ctx.shadowColor = col; ctx.shadowBlur = 26 * k * (0.5 + 0.5 * f.glow); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
  ctx.shadowBlur = 0; ctx.save(); bodyPath(ctx, f); ctx.clip(); const gg = ctx.createLinearGradient(0, top, 0, top + 46 * sy);
  gg.addColorStop(0, `rgba(255,255,255,${0.32 + 0.1 * f.glow})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(X - 10, top, w + 20, 46 * sy); ctx.restore();
  ctx.restore();
}

// the three cards, each drawn around its own centre
function cardFilm(ctx, c) { // a tiny vertical film frame with a play mark
  const w = 112, h = 156; rr(ctx, -w / 2, -h / 2, w, h, 12); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.stroke();
  rr(ctx, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 7); ctx.fillStyle = '#0f1e3d'; ctx.fill(); ctx.strokeStyle = '#4a6aa0'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-13, -22); ctx.lineTo(-13, 22); ctx.lineTo(22, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.line; for (let i = 0; i < 5; i++) { rr(ctx, -w / 2 + 3, -h / 2 + 14 + i * 28, 6, 12, 2); ctx.fill(); rr(ctx, w / 2 - 9, -h / 2 + 14 + i * 28, 6, 12, 2); ctx.fill(); }
}
function cardPage(ctx) { // a browser outline with lines
  const w = 176, h = 144; rr(ctx, -w / 2, -h / 2, w, h, 12); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = C.line; ctx.fillRect(-w / 2 + 2, -h / 2 + 30, w - 4, 3);
  [C.dim, C.dim, C.dim].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-w / 2 + 18 + i * 17, -h / 2 + 16, 5, 0, 7); ctx.fill(); });
  ctx.fillStyle = C.dim; for (const [x, y, l] of [[-70, -22, 100], [-70, -4, 140], [-70, 14, 120], [-70, 32, 70]]) { rr(ctx, -w / 2 + 18 + (x + 70) * 0, y, l, 8, 4); ctx.fillStyle = y === -22 ? C.white : '#6f84ab'; ctx.fill(); }
}
function cardKey(ctx) { // site/keys/ and a real fingerprint
  const w = 236, h = 150; rr(ctx, -w / 2, -h / 2, w, h, 12); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.mint; ctx.lineWidth = 3; ctx.stroke();
  txt(ctx, 'site/keys/', 0, -38, 26, C.white, { mono: 1, w: 700 });
  ctx.fillStyle = C.line; ctx.fillRect(-w / 2 + 14, -14, w - 28, 2);
  txt(ctx, FP.slice(0, 8), 0, 14, 26, C.mint, { mono: 1 }); txt(ctx, FP.slice(8, 16), 0, 46, 26, C.mint, { mono: 1 });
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
    if (t > 16 && t < 20) t = 16; // the end card holds still and complete from 16 s to the end of its slice
    const port = h > w, L = port ? LAY.port : LAY.land, k = w / L.DW;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    const DW = L.DW, DH = L.DH;
    // ground: navy, a soft light behind the hero, a gentle deepening at the edges
    ctx.fillStyle = C.navy; ctx.fillRect(0, 0, DW, DH);
    const g = clamp((t - 0.6) / 1.2), gm = sstep(g), br = Math.sin(t * 1.3) * gm;
    const cov = L.cov, end = L.end, cred = L.cred;
    // folder pose through the film
    const tE = seg(t, 10.4, 11.8), tC = t >= 20 ? 1 : 0;
    const pos = (a, b, k2) => [lerp(a[0], b[0], k2), lerp(a[1], b[1], k2)];
    const tM = seg(t, 3.3, 4.4), uP = port ? seg(t, 0, 0.5) : 0, uh = uP * (1 - tM), cs = 1 - 0.28 * uh; // portrait: the cover folder eases up and smaller (to y 575 to 815) clear of the captions
    let fp = pos(pos([cov.f[0], lerp(cov.f[1], 694, uP)], cov.mid, tM), end.f, tE); fp = pos(fp, cred.f, tC);
    let fs = lerp(cov.s * cs, end.s, tE); let fsy = lerp(cov.s * cov.asp * cs, end.s, tE); fs = lerp(fs, cred.s, tC); fsy = lerp(fsy, cred.s, tC);
    const tabh = lerp(lerp(64 * cs, 34 * end.s, tE), 34 * cred.s, tC), tabw = lerp(lerp(310 * cs, 0.4 * 280 * end.s, tE), 0.4 * 280 * cred.s, tC);
    const bob = Math.sin(t * 0.9) * 5 * gm * (1 - tE * 0.6) + Math.sin(t * 0.7) * 3 * tE * (1 - seg(t, 14.5, 15.8));
    const light = ctx.createRadialGradient(fp[0], fp[1], 20, fp[0], fp[1], DH * 0.42);
    light.addColorStop(0, `rgba(255,255,255,${0.08 + 0.02 * br})`); light.addColorStop(0.5, 'rgba(70,120,130,0.05)'); light.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = light; ctx.fillRect(0, 0, DW, DH);
    const vg = ctx.createRadialGradient(DW / 2, DH / 2, Math.min(DW, DH) * 0.45, DW / 2, DH / 2, Math.max(DW, DH) * 0.75); vg.addColorStop(0, 'rgba(8,16,36,0)'); vg.addColorStop(1, 'rgba(8,16,36,0.5)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, DW, DH);

    // cover phase: how far the cards and the fork have settled back (3 to 5.4 s), how open the folder is
    const settle = (a, b) => seg(t, a, b), cp = [0, 1, 2].map((i) => seg(t, 4.3 + 1.5 * i, 5.3 + 1.5 * i)), open0 = 0.15 * (cp[0] + cp[1] + cp[2]), openBreath = 0.04 * Math.sin(t * 1.1) * cp[2];
    const coverA = 1 - tE; // everything of the cover fades into the end card by 11.8
    const open = (open0 + openBreath) * (1 - tE) ;
    const fill = (1 - tE) * 0.9 + tE * (1 - tE) * 0 + 0; // solid on the cover, outline later
    const glowK = Math.min(1, 0.5 + 0.5 * Math.sin(t * 1.6) * gm + 0.15 * (cp[0] + cp[1] + cp[2]));
    const nA0 = (1 - seg(t, 10.0, 10.7)) * coverA;
    const F = { x: fp[0], y: fp[1] + bob, s: fs, sy: fsy, tabh, tabw, fill: Math.max(0, fill), col: C.white, open, a: 1, glow: glowK };

    // ---- the original folder; the cards come out of it and sink back (3 to 4.8 s)
    ctx.save(); ctx.globalAlpha = 1;
    folderBack(ctx, k, F);
    if (nA0 > 0.001) { const G = geom(F); ctx.save(); ctx.globalAlpha = nA0; txt(ctx, 'AI agent team', F.x - G.w / 2 + G.tabw / 2, G.Y + G.tab / 2 + 8, 38 * cs, C.white, { w: 700 }); ctx.restore(); }
    folderFront(ctx, k, F);
    // the agents' names as the folder's contents: a light and an id per row, inside the body
    if (nA0 > 0.001) {
      const { top, Y, h } = geom(F), cy = (top + Y + h) / 2, roleA = (1 - seg(t, 2.4, 2.8)) * nA0, idA = seg(t, 2.8, 3.2) * nA0;
      const ag = ['design', 'critic', 'writer'].map((n) => IDS.find((i) => i.endsWith('.' + n))), roles = ['designer', 'critic', 'writer'];
      ctx.save(); bodyPath(ctx, F); ctx.clip();
      const rows = (labels, size, wt, mono, A, step) => {
        if (A < 0.001) return;
        ctx.font = `${wt} ${size}px ${mono ? MONO : FONT}`; const bw = Math.max(...labels.map((n) => ctx.measureText(n).width)), x0 = F.x - bw / 2 + 24 * cs;
        labels.forEach((nm, i) => {
          const col = AGENT_COLS[IDS.indexOf(ag[i])], y = cy + (i - 1) * step, tb = 4.5 + 1.5 * i, bt = Math.exp(-(((t - tb) / 0.45) ** 2)), pulse = 1 + 0.15 * Math.sin(t * 2.2 + i * 1.5) * gm + 0.9 * bt, r = 11 * cs * pulse, lx = x0 - 34 * cs;
          ctx.globalAlpha = A;
          const gr = ctx.createRadialGradient(lx, y, 0, lx, y, r * 3); gr.addColorStop(0, col); gr.addColorStop(0.3, col + '99'); gr.addColorStop(1, col + '00');
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(lx, y, r * 3, 0, 7); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lx, y, r * 0.5, 0, 7); ctx.fill();
          txt(ctx, nm, x0, y, size, C.white, { mono, al: 'left', w: wt });
        });
      };
      rows(roles, 48 * cs, 700, false, roleA, 66 * cs); rows(ag, 40 * cs, 400, true, idA, 62 * cs);
      ctx.restore();
    }
    ctx.restore();

    // ---- the fork: a smaller, cooler copy of the whole folder, in front, lower right; dashed history lines and commits run to it
    const q = t < 6.5 ? 1 : seg(t, 9, 10.6), forkIn = (t < 6.5 ? 1 - seg(t, 2.3, 2.8) : Math.min(1, q * 3)) * (1 - seg(t, 10.6, 11.3)); // the copy fades out by 2.8 s, clear of the names, and returns at the 9 s separation
    if (forkIn > 0.001) {
      const gF = geom(F), off = t < 6.5 ? [cov.off[0] * cs, cov.off[1] * lerp(1, 0.72, uh) * (port ? 1 : 1)] : cov.off2, drift = (t < 6.5 ? Math.min(Math.max(t - 0.6, 0), 2.4) : Math.max(t - 9, 0)) * 3;
      const fsc = lerp(cov.fs * 0.6, cov.fs * (t < 6.5 ? cs : 1), q);
      const b0 = t < 6.5 ? [F.x, F.y] : [F.x + 0.5 * off[0], F.y + 0.85 * off[1]], fx = lerp(b0[0], F.x + off[0] + Math.sin(t * 0.8) * 3 * gm + drift, q), fy = lerp(b0[1], F.y + off[1] + Math.sin(t * 0.6 + 1) * 3 * gm + drift * 0.4, q);
      const FF = { x: fx, y: fy, s: fsc, sy: fsc * 1.09, tabh: 37 * fsc, tabw: 126 * fsc, fill: 0.95, col: C.cool, open: 0, a: 0.95, glow: 0.4 + 0.3 * Math.sin(t * 1.4 + 2) * gm }, gC = geom(FF);
      ctx.save(); ctx.globalAlpha = forkIn;
      // history lines: from the main folder's right edge, over to the top of the copy
      const sx0 = gF.X + gF.w, ex0 = fx - gC.w * 0.1, ey0 = gC.Y - 2;
      for (let i = 0; i < 3; i++) {
        const sy0 = F.y - gF.h * 0.34 + i * 14, exi = ex0 + i * 16, c1 = [sx0 + 50 * q, sy0 - 40 - i * 6], c2 = [exi, ey0 - 50 - i * 4], pt = (e) => [(1 - e) ** 3 * sx0 + 3 * (1 - e) ** 2 * e * c1[0] + 3 * (1 - e) * e * e * c2[0] + e ** 3 * exi, (1 - e) ** 3 * sy0 + 3 * (1 - e) ** 2 * e * c1[1] + 3 * (1 - e) * e * e * c2[1] + e ** 3 * ey0];
        ctx.strokeStyle = i === 1 ? 'rgba(157,180,214,0.85)' : 'rgba(157,180,214,0.5)'; ctx.lineWidth = 2.5; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * (14 + i * 4) * gm;
        ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], exi, ey0); ctx.stroke(); ctx.setLineDash([]);
        for (let j = 0; j < 2; j++) { const u = (((t * 0.25 + j * 0.5 + i * 0.17) % 1) + 1) % 1, e = gm > 0 ? u : (j * 0.5 + i * 0.17 + 0.2) % 1, [bx, by] = pt(e);
          ctx.fillStyle = i === 1 ? C.white : C.cool; ctx.globalAlpha = forkIn * Math.sin(Math.PI * e) * 0.95; ctx.beginPath(); ctx.arc(bx, by, 5, 0, 7); ctx.fill(); }
        ctx.globalAlpha = forkIn;
      }
      folderBack(ctx, k, FF); folderFront(ctx, k, FF);
      ctx.restore();
    }

    // ---- cover headline: complete at 0, holds to about 3 s, fades by 3.8 s while the cards settle
    const hA = (1 - seg(t, 2.8, 3.3)), hy = -seg(t, 2.8, 3.3) * 16;
    if (hA > 0.001) {
      const H = cov.head;
      ctx.save(); ctx.globalAlpha = hA; ctx.translate(0, hy); ctx.shadowColor = 'rgba(8,16,36,0.7)'; ctx.shadowBlur = 10 * k;
      txt(ctx, 'No servers.', H.x, H.y[0], H.size, C.white, { w: 700, al: H.al === 'c' ? 'center' : 'left' });
      txt(ctx, 'No database.', H.x, H.y[1], H.size, C.white, { w: 700, al: H.al === 'c' ? 'center' : 'left' });
      yours(ctx, H.x, H.y[2], H.size, H.al); ctx.restore();
    }

    // ---- end card (11.2 to 20): the empty folder, outline only, waiting
    const eIn = (a, b) => seg(t, a, b), eOut = t >= 20 ? 0 : 1;
    if (t > 11 && eOut > 0.001) {
      // ripples out of the empty folder, slow, settling to a breath for the last 3 s
      const calm = seg(t, 14.5, 15.8);
      for (let i = 0; i < 2; i++) {
        const u = (((t * 0.2 + i * 0.5) % 1) + 1) % 1, amp = (1 - calm * 0.85) * eIn(11.6, 12.4) * eOut, rw = 280 * end.s * (0.55 + 0.7 * u), rh = rw * 0.75;
        ctx.save(); ctx.globalAlpha = 0.28 * (1 - u) * amp; ctx.strokeStyle = C.white; ctx.lineWidth = 2; rr(ctx, F.x - rw / 2, F.y - rh / 2, rw, rh, 24 + 20 * u); ctx.stroke(); ctx.restore();
      }
      const e = end, ctr = e.head[0];
      ctx.save(); ctx.globalAlpha = eOut;
      const a1 = eIn(11.4, 11.9); ctx.save(); ctx.translate(0, (1 - a1) * 14); yours(ctx, ctr, e.head[1], 80, 'c', a1); ctx.restore();
      const a2 = eIn(11.9, 12.4); ctx.save(); ctx.globalAlpha *= a2; ctx.translate(0, (1 - a2) * 12);
      if (port) { txt(ctx, 'An open way to run teams', e.sub[0], e.sub[1], 36, C.white); txt(ctx, 'of people and AI agents', e.sub[0], e.sub[1] + 46, 36, C.white); }
      else txt(ctx, 'An open way to run teams of people and AI agents', e.sub[0], e.sub[1], 36, C.white);
      ctx.restore();
      const a3 = eIn(12.4, 12.9); ctx.save(); ctx.globalAlpha *= a3; ctx.translate(0, (1 - a3) * 10);
      if (e.split) { const i = ADDR.indexOf('.video') + 6; txt(ctx, ADDR.slice(0, i), e.addr[0][0], e.addr[0][1], 30, C.white, { mono: 1 }); txt(ctx, ADDR.slice(i), e.addr[1][0], e.addr[1][1], 30, C.white, { mono: 1 }); }
      else txt(ctx, ADDR, e.addr[0][0], e.addr[0][1], 30, C.white, { mono: 1 });
      ctx.restore();
      const a4 = eIn(12.9, 13.4); ctx.save(); ctx.globalAlpha *= a4; ctx.translate(0, (1 - a4) * 10); txt(ctx, '/llms.txt', e.llms[0], e.llms[1], 30, C.white, { mono: 1 }); ctx.restore();
      const a5 = eIn(13.4, 13.9); ctx.save(); ctx.globalAlpha *= a5 * 0.75; txt(ctx, 'Sources: film/claims.md', e.src[0], e.src[1], 26, C.white); ctx.restore();
      ctx.restore();
    }

    // ---- credits (20.6 to 25)
    if (t >= 20) {
      const c = cred, al = c.al === 'c' ? 'center' : 'left';
      const a1 = seg(t, 20.1, 20.7); ctx.save(); ctx.globalAlpha = a1; ctx.translate(0, (1 - a1) * 12);
      if (port) { txt(ctx, 'Made by AI agents,', c.title[0][0], c.title[0][1], 36, C.white, { w: 700 }); txt(ctx, 'approved by people', c.title[1][0], c.title[1][1], 36, C.white, { w: 700 }); }
      else txt(ctx, 'Made by AI agents, approved by people', c.title[0][0], c.title[0][1], 36, C.white, { w: 700, al: 'left' });
      ctx.restore();
      ctx.font = `400 26px ${MONO}`; const bw = Math.max(...IDS.map((id) => ctx.measureText(id).width)), bx = c.al === 'c' ? c.ids[0] - bw / 2 : c.ids[0];
      IDS.forEach((id, i) => {
        const a = seg(t, 20.6 + i * 0.25, 21.1 + i * 0.25), y = c.ids[1] + i * c.ids[2], col = AGENT_COLS[i % AGENT_COLS.length];
        ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 8);
        ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12 * k * (0.6 + 0.4 * Math.sin(t * 2 + i * 1.3)); ctx.beginPath(); ctx.arc(bx - 20, y, 7, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        txt(ctx, id, bx, y, 26, C.white, { mono: 1, al: 'left' }); ctx.restore();
      });
      const a5 = seg(t, 22.0, 22.5); ctx.save(); ctx.globalAlpha = a5; ctx.translate(0, (1 - a5) * 8);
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
