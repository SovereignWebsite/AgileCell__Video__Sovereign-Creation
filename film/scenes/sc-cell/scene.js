// "A cell is a repository": the cell's folder opens, its real file names rise out of it into a list, site/ unfolds into
// the cell's web page, then the camera draws back and the folder is one cell among others inside a larger cell.
// Everything is drawn into a 2D canvas laid out in pixels (one layout per orientation) and shown as a texture on an
// orthographic plane. render(t) is a pure function of t. Apache-2.0. By the scene-smith for sc-cell.
import { DATA } from '../sc-data/data.js';

export const meta = {
  id: 'sc-cell',
  title: 'A cell is a repository',
  beat: "The cell's real files; site/ unfolds into its page; cells hold cells",
  seconds: 17,
  sources: [{ title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation' }],
};

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const MINT = '#ffffff', AMBER = '#ffc857', LINE = '#3a4a6b', PANEL = '#16294d', WHITE = '#ffffff', SEC = '#9aa7bd';
const REPO = DATA.this_cell.repo.split('/').pop(), ADDR = DATA.this_cell.address, FILES = DATA.this_cell.files;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => sstep((t - a) / (b - a));
const outBack = (x) => { x = clamp(x); const c = 1.3; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

const LAY = {
  port: { W: 720, H: 1280,
    label: [360, 78, 28], bigC: [360, 450], bigW: 440,
    smallC: [360, 112], smallW: 150,
    panel: [56, 196, 608, 324], rowX: 96, rowY0: 236, rowDY: 44,
    page: [56, 540, 608, 270], pageStack: true,
    cell: [360, 450], s: 0.56 },
  land: { W: 1280, H: 720,
    label: [640, 62, 28], bigC: [640, 300], bigW: 440,
    smallC: [139, 92], smallW: 130,
    panel: [64, 150, 400, 352], rowX: 100, rowY0: 192, rowDY: 46,
    page: [540, 56, 676, 446], pageStack: false,
    cell: [640, 262], s: 0.7 },
};

function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

// The cell's folder: back panel with a tab, front panel leaning open. (cx, cy) centre, w width.
function folder(c, cx, cy, w, { open = true, alpha = 1, glow = 1, color = MINT, lw = 5 } = {}) {
  if (alpha <= 0.01) return;
  const h = w * 0.75, x = cx - w / 2, y = cy - h / 2, r = w * 0.07, tabW = w * 0.38, tabH = h * 0.12;
  c.save(); c.globalAlpha = alpha; c.lineJoin = 'round'; c.lineWidth = lw;
  const back = () => { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + tabW, y); c.lineTo(x + tabW + tabH, y + tabH); c.lineTo(x + w - r, y + tabH); c.quadraticCurveTo(x + w, y + tabH, x + w, y + tabH + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); };
  back();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(255,255,255,0.03)');
  c.fillStyle = g; c.fill(); c.strokeStyle = color; c.shadowColor = color; c.shadowBlur = 14 * glow; c.stroke(); c.shadowBlur = 0;
  // front panel
  const op = open === true ? 1 : open === false ? 0 : open, fy = y + h * (0.26 + 0.10 * op), sk = w * 0.07 * op;
  c.beginPath(); c.moveTo(x + r + sk, fy); c.lineTo(x + w - r + sk * 0.2, fy); c.quadraticCurveTo(x + w + sk * 0.2, fy, x + w + sk * 0.2 - 2, fy + r);
  c.lineTo(x + w - 3, y + h - r); c.quadraticCurveTo(x + w - 3, y + h, x + w - 3 - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x + sk * 0.3, fy + r); c.quadraticCurveTo(x + sk * 0.4, fy, x + r + sk, fy); c.closePath();
  const g2 = c.createLinearGradient(0, fy, 0, y + h); g2.addColorStop(0, 'rgba(255,255,255,0.22)'); g2.addColorStop(1, 'rgba(255,255,255,0.07)');
  c.fillStyle = '#16294d'; c.fill(); c.fillStyle = g2; c.fill();
  c.shadowColor = color; c.shadowBlur = 10 * glow; c.strokeStyle = color; c.stroke();
  c.restore();
}

// Tiny glyphs by file kind, drawn in a box centred at (x, y), 30 px.
function glyph(c, name, x, y, col) {
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
  if (name === 'now.md') { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x - 11, y - 9 + i * 9, 2.2, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 3, y - 9 + i * 9); c.lineTo(x + 12, y - 9 + i * 9); c.stroke(); } }
  else if (name === 'board.json') { [[-12, 20], [-3, 12], [6, 16]].forEach(([dx, h], i) => { rr(c, x + dx - 1, y - 12, 7, h, 2); c.stroke(); c.fillStyle = col; c.globalAlpha *= 1; }); }
  else if (name === 'chronicle.md') { c.beginPath(); c.moveTo(x - 9, y - 13); c.lineTo(x + 3, y - 13); c.lineTo(x + 10, y - 6); c.lineTo(x + 10, y + 13); c.lineTo(x - 9, y + 13); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 5, y); c.moveTo(x - 4, y + 6); c.lineTo(x + 5, y + 6); c.lineWidth = 2; c.stroke(); }
  else if (name === 'backlog.json') { for (let i = 0; i < 3; i++) { rr(c, x - 12, y - 11 + i * 9, 24 - i * 5, 6, 2); c.fill(); } }
  else if (name === 'cell.json') { c.beginPath(); c.arc(x, y, 11, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); }
  else { c.beginPath(); c.moveTo(x - 12, y + 9); c.lineTo(x - 12, y - 8); c.lineTo(x - 3, y - 8); c.lineTo(x, y - 4); c.lineTo(x + 12, y - 4); c.lineTo(x + 12, y + 9); c.closePath(); c.stroke(); }
  c.restore();
}

function wrapAddr(c, maxW) {
  if (maxW > 0) { const i = ADDR.indexOf('.cells'); if (i > 0) return [ADDR.slice(0, i), ADDR.slice(i)]; }
  const parts = ADDR.split(/(?<=\.)/), lines = []; let cur = '';
  for (const p of parts) { if (cur && c.measureText(cur + p).width > maxW) { lines.push(cur); cur = p; } else cur += p; }
  lines.push(cur); return lines;
}

// The cell's page: browser bar with the address, a title bar, text lines, a video frame. k: how much is open.
let T = 0;
function page(c, L, k, content) {
  const [px, py, pw, ph] = L.page;
  c.save(); c.globalAlpha = clamp(k * 3);
  rr(c, px, py, pw, ph, 18); c.fillStyle = PANEL; c.fill(); c.lineWidth = 3; c.strokeStyle = MINT; c.shadowColor = MINT; c.shadowBlur = 14; c.stroke(); c.shadowBlur = 0;
  c.save(); rr(c, px, py, pw, ph, 18); c.clip();
  // browser bar
  c.font = `26px ${MONO}`; const lines = wrapAddr(c, pw - 56), barH = 24 + lines.length * 32;
  c.fillStyle = '#0f1e3d'; c.fillRect(px, py, pw, barH); c.fillStyle = LINE; c.fillRect(px, py + barH, pw, 3);
  c.globalAlpha = clamp(k * 3); c.fillStyle = WHITE; c.textBaseline = 'middle'; c.textAlign = 'left';
  lines.forEach((l, i) => c.fillText(l, px + 24, py + 12 + 16 + i * 32));
  const by = py + barH + 3;
  // title bar
  const t1 = 1;
  c.globalAlpha = clamp(k * 3) * t1; c.fillStyle = WHITE; c.font = `bold 30px ${SANS}`; c.textBaseline = 'middle'; c.fillText('Sovereign creation', px + 24, by + 38);
  { const ap = Math.sin(Math.PI * clamp((T - 14.2) / 1.6)); if (ap > 0.01) { c.globalAlpha = clamp(k * 3) * ap; c.fillStyle = AMBER; c.fillText('Sovereign creation', px + 24, by + 38); } }
  // lines
  const lw = L.pageStack ? [0.5, 0.42, 0.5, 0.34] : [0.62, 0.55, 0.62, 0.4], vw = L.pageStack ? 0.32 : 0.36;
  lw.forEach((f, i) => { const ti = clamp((content - 0.35 - i * 0.08) * 3); c.globalAlpha = clamp(k * 3) * ti; rr(c, px + 24, by + 66 + i * 26, (pw - 48) * f * ti, 12, 6); c.fillStyle = '#4f6a9c'; c.fill(); });
  // video frame
  const fv = clamp((content - 0.65) * 3), vwid = (pw - 48) * vw, vh = vwid * 0.56;
  const vx = L.pageStack ? px + pw - 24 - vwid : px + 24, vy = L.pageStack ? by + 66 : by + 190;
  c.globalAlpha = clamp(k * 3) * fv; rr(c, vx, vy, vwid, vh, 10); c.fillStyle = '#0f1e3d'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = MINT; c.stroke();
  c.beginPath(); c.moveTo(vx + vwid / 2 - 9, vy + vh / 2 - 13); c.lineTo(vx + vwid / 2 + 14, vy + vh / 2); c.lineTo(vx + vwid / 2 - 9, vy + vh / 2 + 13); c.closePath(); c.fillStyle = MINT; c.fill();
  if (false) { // landscape: a few more lines under the video, to fill the page
    [0.9, 0.7].forEach((f, i) => { const ti = clamp((content - 0.75 - i * 0.1) * 3); c.globalAlpha = clamp(k * 3) * ti; rr(c, px + 24, vy + vh + 22 + i * 26, (pw - 48) * f * ti, 12, 6); c.fillStyle = '#4f6a9c'; c.fill(); });
  }
  c.restore(); c.restore();
}

function draw(c, t, L) {
  T = t;
  const { W, H } = L;
  // ground
  const bg = c.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, Math.max(W, H) * 0.75);
  bg.addColorStop(0, '#142750'); bg.addColorStop(1, '#0c1932'); c.fillStyle = bg; c.fillRect(0, 0, W, H);

  const gk = 1 - 0.05 * seg(t, 13, 14.5); c.save(); c.translate(W / 2, H * 0.36); c.scale(gk, gk); c.translate(-W / 2, -H * 0.36);
  const rows = FILES.length, P = L.panel;
  const rowPos = (i) => [L.rowX + 20, L.rowY0 + i * L.rowDY];
  const tText = (i) => 4.15 + i * 0.6;                    // file i starts rising
  const sIdx = FILES.indexOf('site/');
  const pageK = seg(t, 8.8, 9.3), content = seg(t, 9.5, 12.9);
  const draw13 = 0, pull = 0;

  // folder position and size
  const move = seg(t, 3.6, 4.8);
  let fc = [lerp(L.bigC[0], L.smallC[0], move), lerp(L.bigC[1], L.smallC[1], move)], fw = lerp(L.bigW, L.smallW, move);
  // 13-14.4: back to the middle and a medium size, then the camera draws back
  const cellW = 300, cellC = L.cell;
  fc = [lerp(fc[0], cellC[0], draw13), lerp(fc[1], cellC[1], draw13)]; fw = lerp(fw, cellW, draw13);

  // label (0 to 4 s)
  const lab = Math.min(seg(t, 0.2, 0.9), 1 - seg(t, 3.4, 4.1));
  if (lab > 0) {
    c.save(); c.globalAlpha = lab; c.fillStyle = SEC; c.font = `28px ${MONO}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const parts = REPO.split(/(?<=__)/), maxW = W - 128; let lines = [REPO];
    if (c.measureText(REPO).width > maxW) { lines = []; let cur = ''; for (const p of parts) { if (cur && c.measureText(cur + p).width > maxW) { lines.push(cur); cur = p; } else cur += p; } lines.push(cur); }
    lines.forEach((l, i) => c.fillText(l, L.label[0], L.label[1] + (i - (lines.length - 1) / 2) * 34));
    c.restore();
  }

  // the world transform for the pull back
  const wk = pull, sc = lerp(1, L.s, wk);
  const mainW = [0, -150];                                  // main folder in world units, folder width 300
  const camX = 0, camY = lerp(mainW[1], 0, wk);
  const toScreen = (wx, wy) => [cellC[0] + sc * (wx - camX), cellC[1] + sc * (wy - camY)];
  const phase3 = false;

  if (!phase3) {
    // panel (4 s)
    folder(c, fc[0], fc[1], fw, { open: seg(t, 0.4, 1.8), glow: 1 + 0.5 * Math.sin(t * 2) * (1 - move), lw: fw > 300 ? 6 : 4 });
    c.save(); { const k = 1 - 0.7 * draw13; c.translate(fc[0], fc[1]); c.scale(k, k); c.translate(-fc[0], -fc[1]); }
    const pa = seg(t, 3.9, 4.6) * (1 - draw13);
    if (pa > 0) { c.save(); c.globalAlpha = pa; rr(c, P[0], P[1], P[2], P[3], 18); c.fillStyle = PANEL; c.fill(); c.lineWidth = 1; c.strokeStyle = LINE; c.stroke(); c.restore(); }
    // folder
    // files rising
    FILES.forEach((f, i) => {
      const u = seg(t, tText(i), tText(i) + 0.7); if (u <= 0) return;
      const [rx, ry] = rowPos(i), sx = fc[0] - 30, sy = fc[1] + 10;
      const e = 1 - Math.pow(1 - u, 3), x = lerp(sx, rx, e), y = lerp(sy, ry, e);
      const isSite = f === 'site/';
      c.save(); c.globalAlpha = Math.min(1, u * 2.4) * (1 - draw13); c.textBaseline = 'middle'; c.textAlign = 'left';
      if (isSite && pageK > 0) { rr(c, P[0] + 14, ry - 24, P[2] - 28, 48, 12); c.fillStyle = 'rgba(255,255,255,0.16)'; c.fill(); c.strokeStyle = MINT; c.lineWidth = 2.5; c.stroke(); }
      glyph(c, f, x - 4, y, isSite || f === 'film/' ? MINT : SEC);
      c.font = `30px ${MONO}`; c.fillStyle = WHITE; c.fillText(f, x + 34, y + 1);
      c.restore();
    });
    // the line from site/ to the page, and the page, growing from the row
    if (pageK > 0) {
      const [rx, ry] = rowPos(sIdx), [px, py, pw, ph] = L.page; c.save(); c.globalAlpha = 1 - draw13; c.strokeStyle = MINT; c.lineWidth = 3; c.shadowColor = MINT; c.shadowBlur = 10;
      c.beginPath();
      if (L.pageStack) { c.moveTo(P[0] + P[2] / 2, P[1] + P[3]); c.lineTo(P[0] + P[2] / 2, lerp(P[1] + P[3], py, seg(t, 8.8, 9.3))); }
      else { c.moveTo(P[0] + P[2] - 14, ry); c.lineTo(lerp(P[0] + P[2] - 14, px, seg(t, 8.8, 9.3)), ry); }
      c.stroke(); c.restore();
      const g = seg(t, 9.0, 9.5), rx0 = rowPos(sIdx), L2 = Object.assign({}, L);
      const ax = L.pageStack ? P[0] + P[2] / 2 - 10 : px, ay = L.pageStack ? py : ry - 4, aw = L.pageStack ? 20 : 20, ah = L.pageStack ? 6 : 8;
      const nx = lerp(ax, px, g), ny = lerp(ay, py, g), nw = lerp(aw, pw, g), nh = lerp(ah, ph, g);
      c.save(); c.globalAlpha = (1 - draw13); c.translate(0, 0);
      if (g >= 0.98) { page(c, L, 1, content); }
      else { L2.page = [nx, ny, nw, nh]; c.globalAlpha *= 0.9; rr(c, nx, ny, nw, nh, 12); c.fillStyle = PANEL; c.fill(); c.lineWidth = 3; c.strokeStyle = MINT; c.shadowColor = MINT; c.shadowBlur = 12; c.stroke(); }
      c.restore();
      if (t > 13) { const u = ((t - 13) / 1.2) % 1, [lx0, ly0, lx1, ly1] = L.pageStack ? [P[0] + P[2] / 2, P[1] + P[3], P[0] + P[2] / 2, py] : [P[0] + P[2] - 14, ry, px, ry], pa = Math.sin(Math.PI * u);
        c.save(); c.globalAlpha = pa; c.fillStyle = WHITE; c.shadowColor = WHITE; c.shadowBlur = 16; c.beginPath(); c.arc(lerp(lx0, lx1, u), lerp(ly0, ly1, u), 6, 0, 7); c.fill(); c.restore(); }
    }
    c.restore();
  } else {
    // 13 s on: the cell, then cells holding cells. World folder width 300.
    c.save();
    const outerA = seg(t, 14.0, 15.0), cols = [-370, 0, 370], rowsY = [-150, 150];
    const [ox0, oy0] = toScreen(-560, -310), [ox1, oy1] = toScreen(560, 310);
    if (false) { c.save(); c.globalAlpha = outerA; rr(c, ox0, oy0, ox1 - ox0, oy1 - oy0, 70 * sc); c.fillStyle = 'rgba(22,41,79,0.55)'; c.fill(); c.lineWidth = 4; c.strokeStyle = LINE; c.stroke(); c.restore(); }
    let n = 0;
    for (const ry of rowsY) for (const cx of cols) {
      const isMain = cx === 0 && ry === -150; const [sx, sy] = toScreen(cx, ry);
      if (isMain) { folder(c, sx, sy, 300 * sc, { glow: 1, lw: 5 * Math.max(0.8, sc * 1.4) });
        const mp = Math.sin(Math.PI * clamp((t - 16.0) / 0.9)); if (mp > 0.01) folder(c, sx, sy, 300 * sc, { alpha: mp, color: AMBER, glow: 0, lw: 5 * Math.max(0.8, sc * 1.4) });
        continue; }
      const a = seg(t, 14.4 + n * 0.14, 15.1 + n * 0.14); n++;
      if (a <= 0) continue;
      const pulse = 0;
      // a plain outline; one small folder pulses amber once
      folder(c, sx, sy, 300 * sc * 0.92, { open: false, alpha: a * (0.75 - 0.15 * pulse), glow: 0.4, color: MINT, lw: 3.5 });
      if (pulse > 0.01) folder(c, sx, sy, 300 * sc * 0.92, { open: false, alpha: pulse, color: AMBER, glow: 0, lw: 4.5 });
    }
    c.restore();
  }
  c.restore();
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
      draw(ctx, reduced ? 16.2 : t, L);
      tex.needsUpdate = true; renderer.render(scene, camera);
    },
    dispose() { geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); },
  };
}
