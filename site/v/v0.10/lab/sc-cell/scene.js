// "A cell is a repository" (v0.7, on the shared object kit): the cell's folder opens and its real files lift out as sheets
// into a list; site/ becomes the cell's page, joined to the folder by a line; then the page folds back, the folder closes
// and is named "a cell". All objects are drawn by ../sc-kit/kit.js onto a 2D canvas shown as a texture on an orthographic
// plane. One layout per orientation. render(t) is a pure function of t. Apache-2.0. By the scene-smith for sc-cell.
import { DATA } from '../sc-data/data.js';
import * as K from '../sc-kit/kit.js';

export const meta = {
  id: 'sc-cell',
  title: 'A cell is a repository',
  beat: "The cell's real files; site/ unfolds into its page; the folder closes and is a cell",
  seconds: 8.5,
  sources: [{ title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation' }],
};

const REPO = DATA.this_cell.repo.split('/').pop(), ADDR = DATA.this_cell.address, FILES = DATA.this_cell.files, SHEETS = FILES.filter((f) => !f.endsWith('/'));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => sstep((t - a) / (b - a));
const CELL_LINES = ['{', '  "cell": "' + REPO + '",', '  "title": "Sovereign creation",'];
const SIDX = FILES.indexOf('site/');
// v0.10: when each file lifts out (0.3 s each), on its measured word: holds@1.15 (cell.json), plan@1.56 (now.md), to-do@2.26
// (backlog.json), list@2.56 (board.json), diary@3.26 (chronicle.md), website@4.37 (site/). Unknown names follow the stagger.
const LIFT = { 'cell.json': 0.95, 'now.md': 1.35, 'backlog.json': 2.05, 'board.json': 2.35, 'chronicle.md': 3.05, 'film/': 3.4, 'site/': 4.15 };

const LAY = {
  port: { W: 720, H: 1280, big: [360, 440, 540, 340], small: [360, 232, 380, 240], end: [360, 420, 440, 280], endLabel: 640,
    strip: [360, 480, 420, 38], y0: 430, dy: 48, page: [360, 640, 608, 340], line: 'v' },
  land: { W: 1280, H: 720, big: [640, 290, 540, 340], small: [244, 200, 360, 225], end: [640, 205, 400, 250], endLabel: 395,
    strip: [700, 0, 380, 38], y0: 100, dy: 48, page: [878, 268, 676, 400], line: 'h' },
};

function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

// A file as a paper sheet (kit paper colours), name in dark mono, tiny glyph beside it.
function sheet(c, name, cx, cy, w, h, alpha, hi) {
  if (alpha <= 0.01) return;
  const x = cx - w / 2, y = cy - h / 2; c.save(); c.globalAlpha = alpha;
  c.shadowColor = 'rgba(4,10,26,0.55)'; c.shadowBlur = 8; c.shadowOffsetX = 2; c.shadowOffsetY = 2;
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f6f8fc'); g.addColorStop(1, '#cdd6e8');
  rr(c, x, y, w, h, 5); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = hi ? K.C.mint : 'rgba(15,30,61,0.45)'; c.lineWidth = hi ? 2 : 1; rr(c, x + 0.5, y + 0.5, w - 1, h - 1, 5); c.stroke();
  glyph(c, name, x + 28, cy, '#16294d');
  c.font = `600 30px ${K.MONO}`; c.fillStyle = '#16294d'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(name, x + 56, cy + 1);
  c.restore();
}
function glyph(c, name, x, y, col) {
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2.5; c.lineCap = 'round'; c.lineJoin = 'round';
  if (name === 'now.md') { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x - 10, y - 8 + i * 8, 2, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 3, y - 8 + i * 8); c.lineTo(x + 11, y - 8 + i * 8); c.stroke(); } }
  else if (name === 'board.json') { [[-11, 18], [-3, 11], [5, 15]].forEach(([dx, h]) => { rr(c, x + dx - 1, y - 11, 7, h, 2); c.stroke(); }); }
  else if (name === 'chronicle.md') { c.beginPath(); c.moveTo(x - 8, y - 12); c.lineTo(x + 3, y - 12); c.lineTo(x + 9, y - 6); c.lineTo(x + 9, y + 12); c.lineTo(x - 8, y + 12); c.closePath(); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y); c.moveTo(x - 4, y + 6); c.lineTo(x + 4, y + 6); c.stroke(); }
  else if (name === 'backlog.json') { for (let i = 0; i < 3; i++) { rr(c, x - 11, y - 10 + i * 8, 22 - i * 5, 5, 2); c.fill(); } }
  else if (name === 'cell.json') { c.beginPath(); c.arc(x, y, 10, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
  else { c.beginPath(); c.moveTo(x - 11, y + 8); c.lineTo(x - 11, y - 7); c.lineTo(x - 3, y - 7); c.lineTo(x, y - 4); c.lineTo(x + 11, y - 4); c.lineTo(x + 11, y + 8); c.closePath(); c.stroke(); }
  c.restore();
}

function draw(c, t, L) {
  const { W, H } = L;
  const bg = c.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, Math.max(W, H) * 0.75);
  bg.addColorStop(0, '#142750'); bg.addColorStop(1, '#0c1932'); c.fillStyle = bg; c.fillRect(0, 0, W, H);

  const port = L.line === 'v';
  const move = seg(t, 0.35, 1.05), fin = seg(t, 5.85, 6.65); // move on "folder" 0.55; the page folds back on "plain files" 5.87
  let F = L.big.map((v, i) => lerp(v, L.small[i], move));
  F = F.map((v, i) => lerp(v, L.end[i], fin));
  // the open sheet-gap: opens at the start, stays open, closes with the camera at the end
  const open = seg(t, 0.0, 0.8) * (1 - seg(t, 6.55, 7.35));
  const folderOut = K.drawFolder(c, { x: F[0], y: F[1], w: F[2], h: F[3], label: REPO.split('__').pop(), sheets: SHEETS, open, signed: true, tone: 'main', lines: CELL_LINES });

  const rowPos = (i) => port ? [L.strip[0], L.y0 + i * L.dy] : [L.strip[0], L.y0 + i * L.dy];
  const fade = 1 - fin;
  // sheets lift out of the folder into the list
  if (t > 0.8 && fin < 1) FILES.map((f, i) => [f, i]).reverse().forEach(([f, i]) => {
    const t0 = LIFT[f] ?? 0.95 + i * 0.32, u = seg(t, t0, t0 + 0.3); if (u <= 0) return;
    const [rx, ry] = rowPos(i), sx = F[0], sy = F[1] + F[3] * 0.1, e = 1 - Math.pow(1 - u, 3);
    const isSite = i === SIDX, fa = isSite ? 1 - seg(t, 5.05, 5.45) : 1 - seg(t, 4.3, 4.7);
    sheet(c, f, lerp(sx, rx, e), lerp(sy, ry, e), lerp(F[2] * 0.6, L.strip[3] > 0 ? (port ? L.strip[2] : L.strip[2]) : 400, e), 38, Math.min(1, u * 2.5) * fa * fade, isSite && u >= 1);
  });

  // the page, grown from the site/ row, joined to the folder by a line
  const [sx, sy] = rowPos(SIDX), P = L.page, g = seg(t, 4.6, 5.2), prog = seg(t, 5.0, 6.2); // the page grows on "itself" 4.77
  if (g > 0 && fade > 0) {
    // line from the folder to the page
    const x0 = port ? F[0] : F[0] + F[2] / 2 + 6, y0 = port ? F[1] + F[3] / 2 + 14 : F[1] + 20;
    const x1 = port ? P[0] : P[0] - P[2] / 2, y1 = port ? P[1] - P[3] / 2 : F[1] + 20, lk = seg(t, 4.6, 5.2);
    c.save(); c.globalAlpha = fade; c.strokeStyle = K.C.cool; c.lineWidth = 3; c.setLineDash([]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, lk), lerp(y0, y1, lk)); c.stroke(); c.restore();
    c.save(); c.globalAlpha = g * fade;
    const k = lerp(0.3, 1, g), ox = lerp(sx, P[0], g), oy = lerp(sy, P[1], g);
    c.translate(ox, oy); c.scale(k, k); c.translate(-P[0], -P[1]);
    K.drawPage(c, { x: P[0], y: P[1], w: P[2], h: P[3], address: ADDR, title: 'Sovereign creation', progress: prog });
    c.restore();
    // one amber light travels the line from the folder to the page, over and over
    if (t > 5.25 && t < 6.35 && lk >= 1) {
      const u = ((t - 5.25) / 1.3) % 1, a = Math.sin(Math.PI * u), lx = lerp(x0, x1, u), ly = lerp(y0, y1, u);
      c.save(); c.globalAlpha = a * fade; const rg = c.createRadialGradient(lx, ly, 0, lx, ly, 18); rg.addColorStop(0, 'rgba(255,200,87,0.9)'); rg.addColorStop(1, 'rgba(255,200,87,0)');
      c.fillStyle = rg; c.beginPath(); c.arc(lx, ly, 18, 0, 7); c.fill(); c.fillStyle = K.C.amber; c.beginPath(); c.arc(lx, ly, 6, 0, 7); c.fill(); c.restore();
    }
  }
  // the name, once the folder has closed
  const la = seg(t, 7.25, 7.75); // on "cell" 7.48
  if (la > 0) { c.save(); c.globalAlpha = la; c.font = `bold 40px ${K.FONT}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('a cell', F[0], L.endLabel + (1 - la) * 10); c.restore(); }
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex, depthTest: false, toneMapped: false });
  scene.add(new THREE.Mesh(geo, mat));
  return {
    render(t, w, h) {
      const L = w < h ? LAY.port : LAY.land;
      renderer.setSize(w, h, false);
      if (cv.width !== L.W || cv.height !== L.H) { cv.width = L.W; cv.height = L.H; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, L.W, L.H);
      draw(ctx, reduced ? 8 : t, L);
      tex.needsUpdate = true; renderer.render(scene, camera);
    },
    dispose() { geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); },
  };
}
