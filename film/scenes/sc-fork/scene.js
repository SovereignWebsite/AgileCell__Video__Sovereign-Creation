// "And it is yours": the cell's folder with its history under it, one line per commit, is copied; the copy carries the
// whole stack line for line to an address of its own, and a film frame slides out of it as a release.
// Everything is drawn onto one canvas texture under an orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t.
import { DATA } from '../sc-data/data.js';

export const meta = {
  id: 'sc-fork',
  title: 'Yours to fork',
  beat: 'The folder and its history are copied to an address of your own; the film is a release of the same repository.',
  seconds: 14,
  sources: [
    { title: 'FORKING.md', url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/blob/dev/FORKING.md' },
    { title: 'RELEASES.md', url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/blob/dev/RELEASES.md' },
  ],
};

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const NAVY = '#0f1e3d', PANEL = '#16294d', LINE = '#3a4a6b', FOLD = '#ffffff', AMBER = '#ffc857', SEC = '#9aa7bd';
const AGENT = ['#8fb8ff', '#b9a7ff', '#f2a0c0', '#d9c7a0', '#8fb8ff', '#b9a7ff'];

const TC = DATA.this_cell;
const keyName = TC.keys.map((k) => k.agent.split('@')[0]);
const LINES = TC.commits.map((c) => { const i = keyName.indexOf(c.who); return i >= 0 ? AGENT[i % AGENT.length] : SEC; });
const N = LINES.length;
const ADDR = TC.address;
const addrParts = (() => { const i = ADDR.indexOf('.cells'); return [ADDR.slice(0, i), ADDR.slice(i)]; })();

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;

// Layouts at design size. fw: folder width; o/c: unit centre x and top y for the original (start, end) and the copy.
const LAY = {
  port: { W: 720, H: 1280, fw: 300, fh: 110, o0: [360, 250], o1: [300, 60], c1: [500, 0], tag: 'left', below: false },
  land: { W: 1280, H: 720, fw: 320, fh: 140, o0: [640, 52], o1: [270, 52], c1: [830, 52], tag: 'right', below: true },
};

for (const k of Object.keys(LAY)) { const L = LAY[k]; L.sh = Math.min(N * 3.5, 171.5); L.gap = L.sh / N; L.g = 10; }
LAY.port.c1[1] = LAY.port.o1[1] + 68 + 2 * LAY.port.g + LAY.port.fh + LAY.port.sh + 6;

function folderPath(g, x, y, w, h) {
  const r = 18, tw = w * 0.42, th = 22;
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + tw - 8, y);
  g.quadraticCurveTo(x + tw + 6, y, x + tw + 14, y + th * 0.6);
  g.lineTo(x + tw + 22, y + th);
  g.lineTo(x + w - r, y + th);
  g.quadraticCurveTo(x + w, y + th, x + w, y + th + r);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function drawFolder(g, cx, top, L, bright, glowK) {
  const x = cx - L.fw / 2, y = top, w = L.fw, h = L.fh;
  g.save();
  g.globalAlpha = bright;
  folderPath(g, x, y, w, h);
  const gr = g.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, '#1d3866'); gr.addColorStop(1, PANEL);
  g.fillStyle = gr; g.fill();
  g.save(); g.clip();
  const rg = g.createRadialGradient(cx, y + h * 0.55, 4, cx, y + h * 0.55, w * 0.62);
  rg.addColorStop(0, `rgba(255,255,255,${0.14 * glowK})`); rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg; g.fillRect(x, y, w, h);
  g.restore();
  g.shadowColor = 'rgba(255,255,255,0.7)'; g.shadowBlur = 20 * glowK; g.lineWidth = 5; g.strokeStyle = FOLD; g.lineJoin = 'round';
  folderPath(g, x, y, w, h); g.stroke();
  g.shadowBlur = 0;
  g.restore();
}

function drawStack(g, cx, top, L, bright, tOf, tail, off) {
  // One thin line per commit, oldest nearest the folder; line i grows in from the left at its own time.
  const x00 = cx - L.fw / 2;
  for (let i = 0; i < N; i++) {
    const k = sstep(tOf(i));
    if (k <= 0) continue;
    const o = off ? off(i) : [0, 0], y = top + i * L.gap + o[1];
    const x0 = x00 + (off ? off(i)[0] : 0);
    g.globalAlpha = bright * clamp(k * 1.4);
    g.fillStyle = LINES[i];
    const ww = L.fw * k;
    g.beginPath(); g.roundRect(x0, y, ww, Math.max(1.5, L.gap - 1), 1); g.fill();
    if (tail) { const s = clamp(tail(i)); if (s > 0) { g.globalAlpha = bright * s * 0.9; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x0 + L.fw * ((s * 0.9) % 1) - 10, y, 20, Math.max(1.5, L.gap - 1), 1); g.fill(); } }
  }
  g.globalAlpha = 1;
}

function label(g, cx, y, parts, alpha) {
  g.save(); g.globalAlpha = alpha; g.font = `28px ${MONO}`; g.textBaseline = 'top'; g.textAlign = 'left';
  const ws = parts.map((p) => g.measureText(p[0]).width), tot = ws.reduce((a, b) => a + b, 0);
  let x = cx - tot / 2;
  parts.forEach((p, i) => { g.fillStyle = p[1]; g.fillText(p[0], x, y); x += ws[i]; });
  g.restore();
}

function drawTag(g, cx, cy, k, alpha, tagW) {
  // A film frame card labelled "Releases: the film".
  const w = tagW, h = 156;
  g.save(); g.globalAlpha = alpha * clamp(k * 3);
  const x = cx - w / 2, y = cy - h / 2;
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
  g.fillStyle = PANEL; g.beginPath(); g.roundRect(x, y, w, h, 14); g.fill();
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  g.lineWidth = 3; g.strokeStyle = FOLD; g.beginPath(); g.roundRect(x, y, w, h, 14); g.stroke();
  // frame
  const fx = cx - 54, fy = y + 14, fw = 108, fh = 52;
  g.fillStyle = '#0b1630'; g.beginPath(); g.roundRect(fx, fy, fw, fh, 6); g.fill();
  g.fillStyle = '#d6e4f5';
  for (let i = 0; i < 6; i++) { g.fillRect(fx + 6 + i * 17, fy + 4, 9, 5); g.fillRect(fx + 6 + i * 17, fy + fh - 9, 9, 5); }
  const ig = g.createLinearGradient(fx, fy + 12, fx + fw, fy + fh - 12);
  ig.addColorStop(0, '#2f5d9b'); ig.addColorStop(1, '#8fb8ff');
  g.fillStyle = ig; g.fillRect(fx + 8, fy + 12, fw - 16, fh - 24);
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(cx - 8, fy + fh / 2 - 9); g.lineTo(cx + 10, fy + fh / 2); g.lineTo(cx - 8, fy + fh / 2 + 9); g.closePath(); g.fill();
  g.font = `bold 28px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillStyle = '#ffffff';
  g.fillText('Releases:', cx, y + h - 74); g.fillText('the film', cx, y + h - 40);
  g.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const cv = document.createElement('canvas');
  const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const geo = new THREE.PlaneGeometry(1, 1);
  const mesh = new THREE.Mesh(geo, mat);
  const scene = new THREE.Scene(); scene.add(mesh);
  const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1);

  function frame(t, W, H) {
    const port = H > W, L = port ? LAY.port : LAY.land;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    // ground
    const bg = g.createRadialGradient(W / 2, H * 0.4, 40, W / 2, H * 0.4, Math.max(W, H) * 0.75);
    bg.addColorStop(0, '#142750'); bg.addColorStop(0.55, NAVY); bg.addColorStop(1, '#0b1832');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);

    const LBL_H = 68, GAP = L.g;
    // Unit geometry: label top = U, folder top = U + LBL_H + GAP, stack top = folderTop + fh + GAP.
    const unit = (cx, U) => ({ cx, U, ft: U + LBL_H + GAP, st: U + LBL_H + GAP + L.fh + GAP });

    // Original: moves to its resting place after the copy leaves.
    const mv = ease((t - 3.4) / 1.8);
    const oX = lerp(L.o0[0], L.o1[0], mv), oU = lerp(L.o0[1], L.o1[1], mv);
    const O = unit(oX, oU);
    const dimK = sstep((t - 8) / 1.4);
    const oBright = lerp(1, 0.62, dimK);

    // Copy path: peels off the original, an arc down and right.
    const cStart = unit(L.o0[0] + (port ? 12 : 10), L.o0[1] + (port ? 10 : 8));
    const pk = ease((t - 3.2) / 3.4);
    const cEnd = unit(L.c1[0], L.c1[1]);
    const arcX = port ? 40 : 0, arcY = port ? -20 : -34;
    const cx = lerp(cStart.cx, cEnd.cx, pk) + Math.sin(pk * Math.PI) * arcX;
    const cU = lerp(cStart.U, cEnd.U, pk) + Math.sin(pk * Math.PI) * arcY;
    const bob = t > 9.5 ? Math.sin((t - 9.5) * 1.5) * 3 * sstep((t - 9.5) / 1.5) : 0;
    const C = unit(cx, cU + bob);

    const drawOne = (u, bright, glowK, stackFn, tail) => {
      drawFolder(g, u.cx, u.ft, L, bright, glowK);
      drawStack(g, u.cx, u.st, L, bright, stackFn, tail);
    };

    // lineage: faint dashed path from original to copy
    const lin = sstep((t - 3.6) / 1.2) * (1 - 0.5 * dimK) * (port ? 1 : 1 - sstep((t - 8.2) / 0.6));
    if (lin > 0 && pk > 0.02) {
      g.save(); g.globalAlpha = 0.5 * lin; g.setLineDash([3, 12]); g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = SEC;
      g.beginPath();
      const a = [O.cx + (port ? 60 : 130), O.ft + L.fh * 0.6], b = [C.cx - (port ? 0 : 130), C.ft + L.fh * 0.4];
      if (port) { g.moveTo(O.cx + L.fw / 2, O.ft + L.fh * 0.6); g.bezierCurveTo(O.cx + L.fw / 2 + 90, O.ft + L.fh * 0.6, C.cx + L.fw / 2 + 90, C.ft - 100, C.cx + L.fw / 2 - 30, C.ft); }
      else { g.moveTo(O.cx + L.fw / 2 + 6, O.ft + L.fh * 0.5); g.bezierCurveTo(O.cx + L.fw / 2 + 100, O.ft + L.fh * 0.5 - 50, C.cx - L.fw / 2 - 100, C.ft + L.fh * 0.5 - 50, C.cx - L.fw / 2 - 6, C.ft + L.fh * 0.5); }
      g.stroke(); g.restore();
    }

    // original
    const oIn = sstep(t / 0.8);
    // address wraps onto two lines
    const oLabAlpha = oIn * oBright;
    g.save(); g.globalAlpha = oLabAlpha; g.font = `28px ${MONO}`; g.textBaseline = 'top'; g.textAlign = 'center';
    g.fillStyle = '#ffffff'; g.fillText(addrParts[0], O.cx, O.U);
    g.fillStyle = '#ffffff'; g.fillText(addrParts[1], O.cx, O.U + 34);
    g.restore();
    // the film tag belongs to the ORIGINAL (a fork copies files and history, not Releases)
    const tk = ease((t - 8.4) / 2.0);
    if (tk > 0) {
      const sway = t > 10.6 ? Math.sin((t - 10.6) * 1.3) * 4 * sstep((t - 10.6) / 1.2) : 0;
      drawTag(g, lerp(O.cx, O.cx + L.fw / 2 + 14 + 100, tk), O.ft + L.fh * 0.58 + sway, tk, 1, 200);
    }
    g.save(); g.globalAlpha = oIn;
    drawOne(O, oBright * oIn, lerp(0.85, 0.35, dimK), (i) => (t - 0.7 - i * 0.1) / 0.5, null);
    g.restore();
    // commit count beside the stack
    const cnt = sstep((t - 2.0) / 0.8);
    const countTxt = `${N} commits`;
    const countAt = (u, a, below) => { g.save(); g.globalAlpha = a; g.font = `28px ${SANS}`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillStyle = SEC; if (below) { g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(countTxt, u.cx, u.st + N * L.gap + 4); } else g.fillText(countTxt, u.cx - L.fw / 2 - 14, u.st + (N * L.gap) / 2); g.restore(); };
    countAt(O, cnt * oBright, true);

    // copy
    if (t >= 3.0) {
      const born = sstep((t - 3.0) / 0.5);
      const glowK = lerp(0.6, 1.25, sstep((t - 8) / 1.5));
      g.save(); g.globalAlpha = born;
      // the copy's stack: lines follow the folder with a lag, line for line
      const lagOff = (i) => {
        const pi = ease((t - 3.2 - (N - i) * 0.045) / 3.4);
        return [lerp(cStart.cx, cEnd.cx, pi) + Math.sin(pi * Math.PI) * arcX - (cx), lerp(cStart.U, cEnd.U, pi) + Math.sin(pi * Math.PI) * arcY - cU];
      };
      drawFolder(g, C.cx, C.ft, L, 1, glowK);
      // keep folder drawn above the tag mid-slide
      const fakeBright = 1;
      drawStack(g, C.cx, C.st, L, fakeBright, () => 1, t > 8.4 ? (i) => { const s = (t - 8.4 - i * 0.07) / 1.6; return s > 0 && s < 1 ? Math.sin(s * Math.PI) : 0; } : null, lagOff);
      g.restore();
      // address label of the copy
      const la = sstep((t - 5.4) / 1.2);
      label(g, C.cx, C.U + LBL_H - 34, [['github.com/', '#ffffff'], ['your-name', AMBER]], la);
      countAt(C, sstep((t - 6) / 1), L.below);
    }
    tex.needsUpdate = true;
  }

  function render(t, w, h) {
    if (reduced) t = 12;
    renderer.setSize(w, h, false);
    frame(t, w, h);
    renderer.render(scene, camera);
  }
  function dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); }
  return { render, dispose };
}
