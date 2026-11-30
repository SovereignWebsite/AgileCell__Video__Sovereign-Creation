// "So you can take it anywhere": the cell's folder with its history under it (one line per commit) is copied to an address
// of your own; the copy carries the whole history. A film frame slides out of the ORIGINAL only: a fork does not copy
// Releases. Objects come from the shared kit (../sc-kit/kit.js); render(t) is a pure function of t.
import { DATA } from '../sc-data/data.js';
import { C, FONT, MONO, drawFolder, drawHistory, drawTrail, drawFilmFrame } from '../sc-kit/kit.js';

export const meta = {
  id: 'sc-fork',
  title: 'Yours to fork',
  beat: 'The folder and its history are copied to an address of your own; the film is a release of the original repository only.',
  seconds: 11.5,
  sources: [
    { title: 'FORKING.md', url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/blob/dev/FORKING.md' },
    { title: 'RELEASES.md', url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/blob/dev/RELEASES.md' },
  ],
};

const TC = DATA.this_cell, REPO = TC.repo.split('/')[1];
const FILES = TC.files.filter((f) => !f.endsWith('/')).slice(0, 4);
const AGENT = [C.sky, C.lilac, C.rose, C.sand, C.sky, C.lilac];
const keyName = TC.keys.map((k) => k.agent.split('@')[0]);
const COLORS = TC.commits.map((c) => { const i = keyName.indexOf(c.who); return i >= 0 ? AGENT[i % AGENT.length] : C.sec; });
const N = COLORS.length;
const ADDR = TC.address, cut = ADDR.indexOf('.cells');
const ADDR_LINES = [ADDR.slice(0, cut), ADDR.slice(cut)];

const CELL_LINES = ['{', '  "cell": "' + REPO + '",', '  "title": "Sovereign creation",'];
const TAB = REPO.split('__').pop();
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;

// Layouts (design pixels). fw/bh: folder body; cx/by: body centre of the original at rest and its start; c: the copy.
const LAY = {
  port: { W: 720, H: 1280, fw: 320, bh: 130, hh: 110, lab: 56,
    o0: [216, 284], o1: [216, 284], c1: [504, 630], tag: [525, 277], copyLabel: 'right', cntLeft: true },
  land: { W: 1280, H: 720, fw: 340, bh: 180, hh: 130, lab: 40,
    o0: [250, 248], o1: [250, 248], c1: [900, 248], tag: [575, 262], copyLabel: 'left', cntLeft: false },
};

function text(g, s, x, y, size, col, al = 'left', mono = true, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.font = `${mono ? 400 : 600} ${size}px ${mono ? MONO : FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2);
  scene.add(new THREE.Mesh(geo, mat));

  function draw(t, W, H) {
    const port = H > W, L = port ? LAY.port : LAY.land, DW = L.W;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    g.setTransform(W / DW, 0, 0, W / DW, 0, 0);
    const bg = g.createRadialGradient(DW / 2, L.H * 0.4, 40, DW / 2, L.H * 0.4, Math.max(DW, L.H) * 0.8);
    bg.addColorStop(0, '#142750'); bg.addColorStop(0.6, C.ground); bg.addColorStop(1, '#0b1832');
    g.fillStyle = bg; g.fillRect(0, 0, DW, L.H);

    const HIST_GAP = 12;
    const bodyBottom = (cy) => cy + L.bh / 2;
    const mv = ease((t - 2.1) / 1.3);
    const oC = [lerp(L.o0[0], L.o1[0], mv), lerp(L.o0[1], L.o1[1], mv)];
    const dim = sstep((t - 6.6) / 1.2), oA = lerp(1, 0.62, dim), oIn = sstep(t / 0.5);
    const pk = ease((t - 1.8) / 2.6), pkH = ease((t - 2.0) / 2.6);
    const cStart = [L.o1[0], L.o1[1]];
    // the copy flashes in place, then moves sideways first (clear of the original) and then down to its address
    const sepX = port ? 520 : 620, k1 = ease((t - 2.35) / 1.6), k2 = ease((t - 3.0) / 2.2); // v0.10: born on 'Copy' 2.43; down early enough that its address clears the original's by 4.0 s
    const bob = t > 8.8 ? Math.sin((t - 8.8) * 1.7) * 3 * sstep((t - 8.8) / 1.0) : 0;
    const cPos = () => [lerp(lerp(cStart[0], sepX, k1), L.c1[0], k2), lerp(cStart[1], L.c1[1], k2)];
    const px = k1;
    const cC = cPos(); cC[1] += bob;
    const cH = cC;

    // original: address above (left aligned with the folder), history under it
    const oLeft = oC[0] - L.fw / 2, oHistY = bodyBottom(oC[1]) + HIST_GAP;
    const labelY = oC[1] - L.bh / 2 - 40 - 10 - 68;
    ADDR_LINES.forEach((s, i) => text(g, s, oLeft, labelY + 17 + i * 34, 28, '#ffffff', 'left', true, oIn * oA));

    // trail from original to copy
    const lin = sstep((t - 5.55) / 0.8) * (1 - 0.4 * dim); // v0.10: the fork's line on 'forking' 5.79
    if (lin > 0) {
      // portrait: from beside the original's history down to just above the copy's address, never through its words
      const x1 = port ? oLeft + L.fw + 8 : oLeft + L.fw, y1 = port ? oC[1] + L.bh / 2 + 36 : oC[1] - L.bh / 2 - 20;
      const x2 = port ? cC[0] - 20 : cC[0] - L.fw / 2, y2 = port ? cC[1] - L.bh / 2 - 102 : cC[1] - L.bh / 2 - 20;
      drawTrail(g, { x1, y1, x2, y2, color: C.cool, alpha: 0.9 * lin, phase: t * 0.6 });
    }

    // the film tag belongs to the original (a fork copies the files and history, not Releases)
    const tk = ease((t - 9.0) / 1.4); // v0.10: after 'come with you', in the closing hold
    if (tk > 0) {
      const sway = t > 10.4 ? Math.sin((t - 10.4) * 1.3) * 3 * sstep((t - 10.4) / 1.0) : 0;
      const tx = lerp(oC[0], L.tag[0], tk), ty = lerp(oC[1], L.tag[1], tk) + sway;
      drawFilmFrame(g, { x: tx, y: ty, w: 200, h: 112, credit: 'Releases: the film', creditW: 290, alpha: sstep(tk * 3) });
    }

    // original folder + history
    const open = Math.sin(Math.PI * sstep((t - 1.8) / 1.6)) * 0.5;
    drawFolder(g, { x: oC[0], y: oC[1], w: L.fw, h: L.bh, label: TAB, sheets: FILES, lines: CELL_LINES, open, signed: true, tone: 'main', alpha: oIn * oA });
    const grow = sstep((t - 0.3) / 1.2);
    if (grow > 0.001) { g.save(); g.beginPath(); g.rect(oLeft - 2, oHistY - 2, L.fw + 4, L.hh * grow + 2); g.clip();
      drawHistory(g, { x: oLeft, y: oHistY, w: L.fw, h: L.hh, n: N, colors: COLORS, alpha: oIn * oA }); g.restore(); }
    const cnt = `${N} commits`;

    // copy
    if (t >= 2.2) {
      const born = t < 2.5 ? Math.sin(Math.PI * clamp((t - 2.2) / 0.3)) * 0.5 : sstep((t - 2.5) / 0.25) * 0.5 + 0.5;
      const cLeft = cC[0] - L.fw / 2, cHy = bodyBottom(cH[1]) + HIST_GAP;
      drawFolder(g, { x: cC[0], y: cC[1], w: L.fw, h: L.bh, label: 'your copy', sheets: FILES, lines: CELL_LINES, open: 0, signed: false, tone: 'copy', alpha: born });
      const cg = sstep((t - 7.65) / 2.3); // v0.10: the copy's history on 'whole history' 7.87
      if (cg > 0.001) { g.save(); g.beginPath(); g.rect(cH[0] - L.fw / 2 - 2, cHy - 2, L.fw + 4, L.hh * cg + 2); g.clip();
        drawHistory(g, { x: cH[0] - L.fw / 2, y: cHy, w: L.fw, h: L.hh, n: N, colors: COLORS, alpha: born }); g.restore(); }
      const la = sstep((t - 4.1) / 0.5), // v0.10: on 'GitHub account' 3.91 to 4.21 (not earlier: in portrait the copy must first clear the original's address)
        ly = cC[1] - L.bh / 2 - 40 - 10 - 17;
      const parts = [['github.com/', '#ffffff'], ['your-name', C.amber]], AS = port ? 26 : 28; // 26 px in portrait keeps it clear of the original's history
      g.save(); g.font = `400 ${AS}px ${MONO}`; const ws = parts.map((p) => g.measureText(p[0]).width), tot = ws[0] + ws[1]; g.restore();
      let x = L.copyLabel === 'right' ? 664 - tot : cLeft;
      parts.forEach((p, i) => { text(g, p[0], x, ly, AS, p[1], 'left', true, la); x += ws[i]; }); // full opacity from 4.6 s and held: the address is the copy's own
      const ca = sstep((t - 8.65) / 0.6); // on 'come with you' 8.87
      if (L.cntLeft) text(g, cnt, cH[0] - L.fw / 2 - 16, cHy + L.hh / 2, 28, C.sec, 'right', false, ca);
      else text(g, cnt, cH[0] + L.fw / 2 + 16, cHy + L.hh / 2, 28, C.sec, 'left', false, ca);
    }
    if (L.cntLeft) text(g, cnt, oLeft, oHistY + L.hh + 24, 28, C.sec, 'left', false, sstep((t - 1.0) / 0.5) * oA);
    else text(g, cnt, oLeft + L.fw + 16, oHistY + L.hh / 2, 28, C.sec, 'left', false, sstep((t - 1.0) / 0.5) * oA);
  }

  return {
    render(t, w, h) {
      if (reduced) t = 11;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; renderer.setSize(w, h, false); }
      draw(t, w, h); tex.needsUpdate = true; renderer.render(scene, camera);
    },
    dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); },
  };
}
