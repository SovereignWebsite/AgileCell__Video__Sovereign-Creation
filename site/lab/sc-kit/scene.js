// The object kit's showcase: every object of ./kit.js at its real film size on the navy ground, drawn from the cell's real
// data (the repository name, its files, its five agent keys, its address). The folder opens and closes across the 12 s; the
// first half shows the folder, lights, key cards and commit chips, the second half the page, film frame and gate (which
// opens at 8 s). One layout each for portrait (720x1280) and landscape (1280x720). A lab scene component (see ../harness.js);
// render(t) is a pure function of t. Apache-2.0. By c.productions.
import { DATA } from '../sc-data/data.js';
import { C, drawFolder, drawLight, lightPitch, drawKeyCard, drawPage, drawFilmFrame, drawCommitChip, drawGate, drawTrail, drawRented } from './kit.js';

export const meta = {
  id: 'sc-kit',
  title: 'The object kit',
  beat: 'Every object the film draws, at film size, from real data: the folder, five agent lights, key cards with identicons, a page, a film frame, commit chips and the approval gate.',
  seconds: 12,
  sources: [{ title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation' }],
};

const cell = DATA.this_cell, REPO = cell.repo.split('/')[1], KEYS = cell.keys, FILES = cell.files.filter((f) => !f.endsWith('/')).slice(0, 4);
const COLS = [C.sky, C.lilac, C.rose, C.sand, C.sky];
const short = (id) => id.split('@')[0].split('.')[1];
const fpOf = (k) => k.signing.replace('sha256:', '').slice(0, 16);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sstep = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, seg = (t, a, b) => sstep((t - a) / (b - a));
const COMMITS = [['e9a38ce', 0], ['7f7ce88', 2], ['649fd29', 1]].map(([sha, i]) => { const c = cell.commits.find((x) => x.sha === sha); return { sha, agent: c.who.replace(/\.sovereign-creation$/, ''), col: COLS[i] }; });

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2);
  scene.add(new THREE.Mesh(geo, mat));

  function draw(t, w, h) {
    const port = h > w;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h); ctx.setTransform(w / (port ? 720 : 1280), 0, 0, w / (port ? 720 : 1280), 0, 0);
    ctx.fillStyle = C.ground; ctx.fillRect(0, 0, 720, 1280); ctx.fillRect(0, 0, 1280, 1280);
    const open = Math.pow(Math.sin(Math.PI * t / 12), 2), A = 1 - seg(t, 5.3, 6.3), Bb = seg(t, 5.7, 6.7);
    const sig = 0.4 + 0.6 * seg(t, 0.2, 1.0);
    const L = port
      ? { f: [270, 240, 420, 260], th: [[586, 230], [586, 340]], cp: [524, 905, 280, 170], lx: 120, ly: 428, ls: lightPitch(10), kx: 360, ky: [848, 1000], cx: 360, cy: [1104, 1152, 1200], px: 360, py: 592, pw: 608, ph: 330, fx: 206, fy: 852, fw: 300, fh: 169, gx: 250, gy: 1090, gw: 130, trail: 0 }
      : { f: [286, 222, 440, 270], th: [[580, 190], [580, 300]], cp: [300, 540, 300, 180], lx: 690, ly: 78, ls: lightPitch(10), kx: 930, ky: [466, 612], cx: 300, cy: [446, 496, 546], nb: 622, px: 920, py: 230, pw: 560, ph: 330, fx: 700, fy: 545, fw: 300, fh: 169, gx: 1010, gy: 575, gw: 120, trail: 1 };
    ctx.textBaseline = 'middle';
    const F = L.f; // the hero folder, and two small ones: the cover-thumbnail test (120 px wide) and a folder with no home
    drawFolder(ctx, { x: F[0], y: F[1], w: F[2], h: F[3], label: 'Sovereign-Creation', sheets: FILES, lines: ['{', '  "cell": "AgileCell__Video__Sovereign-Creation",', '  "topic": "video",'], open, signed: true, tone: 'main' });
    drawFolder(ctx, { x: L.th[0][0], y: L.th[0][1], w: 120, h: 78, sheets: FILES, open: open * 0.5, signed: true, tone: 'main', detail: 'low' });
    drawFolder(ctx, { x: L.th[1][0], y: L.th[1][1], w: 120, h: 78, sheets: FILES, tone: 'nohome', detail: 'low' });
    // first half: lights, key cards, commit chips
    if (A > 0.001) {
      ctx.save(); ctx.globalAlpha = A;
      KEYS.forEach((k, i) => drawLight(ctx, { x: L.lx, y: L.ly + i * L.ls, r: 10, color: COLS[i], name: short(k.agent), alpha: sig, pulse: 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3), phase: t * 0.5 + i }));
      [1, 4].forEach((ki, i) => drawKeyCard(ctx, { x: L.kx, y: L.ky[i], w: 540, file: KEYS[ki].agent.split('@')[0] + '.json', fingerprint: fpOf(KEYS[ki]), color: C.mint, alpha: 1 }));
      if (L.nb) [0, 1, 2].forEach((i) => drawLight(ctx, { x: 150 + i * 150, y: L.nb, r: 10, color: COLS[i + 1], name: short(KEYS[i + 1].agent), nameBelow: true, pulse: 0.5, phase: t * 0.5 + i }));
      COMMITS.forEach((c, i) => drawCommitChip(ctx, { x: L.cx, y: L.cy[i], sha: c.sha, agent: c.agent, color: c.col, signed: true, alpha: 1 }));
      ctx.restore();
    }
    // second half: the page, the film frame, the gate
    if (Bb > 0.001) {
      ctx.save(); ctx.globalAlpha = Bb;
      { const q = L.cp; if (L.trail) drawTrail(ctx, { x1: F[0] + 90, y1: F[1] + F[3] / 2 + 6, x2: q[0] + 40, y2: q[1] - q[3] / 2 - 46, color: C.cool, alpha: 0.9, phase: t * 0.8 });
        drawFolder(ctx, { x: q[0], y: q[1], w: q[2], h: q[3], label: 'fork', sheets: FILES, lines: ['{', '  "cell": "AgileCell__Video__Sovereign-Creation",', '  "topic": "video",'], open: open * 0.6, tone: 'copy' }); }
      drawPage(ctx, { x: L.px, y: L.py, w: L.pw, h: L.ph, address: cell.address, title: 'Sovereign creation', progress: seg(t, 6.2, 8.2), alpha: 1 });
      drawFilmFrame(ctx, { x: L.fx, y: L.fy, w: L.fw, h: L.fh, credit: 'kit demo frame', creditW: 300 });
      if (port) { const fd = seg(t, 8, 9.6); [['server', 530, 1036, 112], ['database', 626, 1040, 62], ['invoice', 522, 1156, 66], ['dashboard', 626, 1154, 112]].forEach(([kind, rx, ry, rw]) => drawRented(ctx, { x: rx, y: ry, w: rw, kind, fade: fd })); }
      drawGate(ctx, { x: L.gx, y: L.gy, w: L.gw, open: seg(t, 8, 9.2), approved: t >= 9.6, who: 'a person approves', alpha: 1 });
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
