// A real cell's afternoon. Proof, on a real clock: another cell's folder and the first film it made (drawn as abstract
// shapes, not copied), then one timeline from that cell's first commit to the draft the cell approved, with the three
// versions spaced evenly between, then two new agents from two other accounts arriving as lights, each lighting a key card.
// Every time, id and fingerprint comes from DATA. Drawn on a 2D canvas under an orthographic WebGL quad, one layout per
// orientation (720x1280 and 1280x720). A lab scene component (see ../harness.js). render(t) is a pure function of t.
import { DATA } from '../sc-data/data.js';

export const meta = {
  id: 'sc-proof',
  title: 'A real cell\'s afternoon',
  beat: 'The SSC cell\'s real commit timeline, credited; keys from two other accounts arrive',
  seconds: 18,
  sources: [{ title: 'The SSC folk heritage cell', url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage' }],
};

const NAVY = '#0f1e3d', PANEL = '#16294d', LINE = '#3a4a6b', WHITE = '#ffffff', SOFT = '#9aa7bd', MINT = '#86c9a6', AMBER = '#ffc857';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif', MONO = 'ui-monospace, Menlo, Consolas, monospace';
const AGENT_COL = ['#f2a0c0', '#5fd0c5'], AGENT_LAB = ['another account', 'account B'];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

const S = DATA.ssc_cell;
const REPO = S.repo.split('/')[1];
const hhmm = (u) => u.slice(11, 16);
const T0 = hhmm(S.first_work.utc), T1 = hhmm(S.approved_by_cell.utc);
const SECS = Math.round(S.film.seconds);
const VERS = S.film.versions;
const idOf = (a) => a.split('@')[0];
const AG = ['ssc.conductor@SSC-May27.mondweep', 'maestro.b@account-b.dinis'].map((id) => S.keys.find((k) => k.agent === id));

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
  const geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, depthTest: false });
  scene.add(new THREE.Mesh(geo, mat));

  const txt = (s, x, y, px, col, o = {}) => {
    g.font = `${o.w || 400} ${px}px ${o.mono ? MONO : FONT}`; g.textAlign = o.align || 'left'; g.textBaseline = 'middle'; g.fillStyle = col;
    if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 16; } g.fillText(s, x, y); g.shadowBlur = 0;
  };
  const glow = (x, y, r, col, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(0.35, rgba(col, a * 0.28)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const dot = (x, y, r, col, a = 1) => { glow(x, y, r * 5, col, 0.5 * a); g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = rgba('#ffffff', 0.85 * a); g.beginPath(); g.arc(x, y, r * 0.45, 0, 7); g.fill(); };

  function folderPath(x, y, w, h) {
    const r = Math.min(w, h) * 0.09, tw = w * 0.4, th = h * 0.13, tr = r * 0.7;
    g.beginPath(); g.moveTo(x + r, y + th); g.lineTo(x + tw - tr * 2, y + th); g.arcTo(x + tw, y + th, x + tw + tr, y + th - tr * 0.1, tr * 0.0001);
    g.restore && 0; g.beginPath();
    g.moveTo(x + tr, y); g.lineTo(x + tw, y); g.lineTo(x + tw + th * 0.9, y + th); g.lineTo(x + w - r, y + th);
    g.arcTo(x + w, y + th, x + w, y + th + r, r); g.lineTo(x + w, y + h - r); g.arcTo(x + w, y + h, x + w - r, y + h, r);
    g.lineTo(x + r, y + h); g.arcTo(x, y + h, x, y + h - r, r); g.lineTo(x, y + tr); g.arcTo(x, y, x + tr, y, tr); g.closePath();
  }
  function drawFolder(x, y, w, h, prog, pulse) {
    folderPath(x, y, w, h);
    const fa = ramp(prog, 0.5, 1); const gr = g.createLinearGradient(x, y, x, y + h);
    gr.addColorStop(0, rgba('#ffffff', 0.10 * fa)); gr.addColorStop(1, rgba('#ffffff', 0.025 * fa)); g.fillStyle = gr; g.fill();
    g.save(); g.setLineDash([2400]); g.lineDashOffset = 2400 * (1 - eo(prog)) * 1; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = '#ffffff';
    g.shadowColor = 'rgba(255,255,255,0.45)'; g.shadowBlur = 14 + 5 * pulse; g.stroke(); g.restore();
  }

  // the first film, drawn as abstract shapes: dark frame, fields as soft bands, one bowed string in amber
  function drawFilm(x, y, w, h, t, alpha) {
    g.save(); g.globalAlpha = alpha; g.beginPath(); g.roundRect(x, y, w, h, 10); g.clip();
    const bg = g.createLinearGradient(x, y, x, y + h); bg.addColorStop(0, '#0a1226'); bg.addColorStop(1, '#101c36'); g.fillStyle = bg; g.fillRect(x, y, w, h);
    const bands = [[0.52, 0.1, '#5f9a86', 0.28], [0.62, 0.12, '#86a86a', 0.24], [0.74, 0.12, '#4f7fa6', 0.26], [0.86, 0.16, '#6a7fb0', 0.22]];
    bands.forEach(([fy, fh, c, a], i) => { const by = y + h * fy, bh = h * fh, sh = ((t * (6 + i * 3)) % w);
      const lg = g.createLinearGradient(x - sh, 0, x - sh + w, 0); lg.addColorStop(0, rgba(c, a * 0.4)); lg.addColorStop(0.5, rgba(c, a)); lg.addColorStop(1, rgba(c, a * 0.4));
      const vg = g.createLinearGradient(0, by, 0, by + bh); vg.addColorStop(0, rgba('#000000', 0)); vg.addColorStop(0.5, rgba('#ffffff', 0)); vg.addColorStop(1, rgba('#000000', 0));
      g.fillStyle = lg; g.fillRect(x, by, w, bh); g.fillStyle = vg; g.fillRect(x, by, w, bh); });
    // soft moon
    glow(x + w * 0.7, y + h * 0.16, w * 0.35, '#e9e4d0', 0.16);
    // the string: bowed across the frame, vibrating, with a bright point running along it
    const sag = h * 0.1 * (1 + 0.18 * Math.sin(t * 11)), sx = x + 8, ex = x + w - 8, sy = y + h * 0.36, ey = y + h * 0.3;
    g.lineCap = 'round'; g.strokeStyle = AMBER; g.lineWidth = 3.4; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + ex) / 2, (sy + ey) / 2 + sag, ex, ey); g.stroke(); g.shadowBlur = 0;
    const u = (t * 0.7) % 1, bx = lerp(lerp(sx, (sx + ex) / 2, u), lerp((sx + ex) / 2, ex, u), u), by2 = lerp(lerp(sy, (sy + ey) / 2 + sag, u), lerp((sy + ey) / 2 + sag, ey, u), u);
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(bx, by2, 4, 0, 7); g.fill();
    g.restore();
    g.save(); g.globalAlpha = alpha; g.lineWidth = 2; g.strokeStyle = LINE; g.beginPath(); g.roundRect(x, y, w, h, 10); g.stroke(); g.restore();
  }

  // one layout per orientation, in design pixels
  const L = {
    port: { W: 720, H: 1280,
      folder: { x: 56, y: 150, w: 300, h: 236 }, film: { x: 408, y: 112, w: 170, h: 302 }, secs: { x: 596, y: 330 }, flabel: { x: 56, y: 458 }, credit: { x: 56, y: 506 },
      axis: { x0: 150, y0: 214, x1: 150, y1: 700, vert: true } },
    land: { W: 1280, H: 720,
      folder: { x: 64, y: 70, w: 330, h: 260 }, film: { x: 470, y: 50, w: 168, h: 298 }, secs: { x: 662, y: 300 }, flabel: { x: 64, y: 382 }, credit: { x: 64, y: 430 },
      axis: { x0: 118, y0: 270, x1: 1162, y1: 270, vert: false } },
  };

  function drawA(t, lay, k) {
    const a = 1 - sstep(ramp(t, 3.8, 4.8)); if (a <= 0) return;
    const f = lay.folder, fp = ramp(t, 0.15, 1.3), pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
    g.save(); g.globalAlpha = a * (1 - 0.2 * ramp(t, 3.8, 4.8));
    glow(f.x + f.w / 2, f.y + f.h / 2, f.w * 0.9, '#ffffff', 0.06 * fp);
    // the film rises out of the folder
    const ep = eo(ramp(t, 1.4, 2.9)), fl = lay.film, cx0 = f.x + f.w * 0.5, cy0 = f.y + f.h * 0.5;
    if (ep > 0) { const sc = lerp(0.3, 1, ep), w = fl.w * sc, h = fl.h * sc, cx = lerp(cx0, fl.x + fl.w / 2, ep), cy = lerp(cy0 + 20, fl.y + fl.h / 2, ep);
      drawFilm(cx - w / 2, cy - h / 2, w, h, t, clamp(ep * 2)); }
    drawFolder(f.x, f.y, f.w, f.h, fp, pulse);
    // the folder's front shelf hides the foot of the film as it leaves
    const lp = ramp(t, 0.7, 1.7);
    if (lp > 0) {
      g.save(); g.globalAlpha *= lp; const nm = REPO, two = k < 1;
      txt(nm, lay.flabel.x, lay.flabel.y, 26, WHITE, { mono: true, w: 400 });
      g.restore();
      const cp = ramp(t, 2.9, 3.8);
      if (cp > 0) { g.save(); g.globalAlpha *= cp; const pre = 'Film: ';
        g.font = `400 26px ${FONT}`; const pw = g.measureText(pre).width; g.font = `400 26px ${MONO}`; const nw = g.measureText(REPO).width;
        if (pw + nw <= lay.W - 112) { txt(pre, lay.credit.x, lay.credit.y, 26, SOFT); txt(REPO, lay.credit.x + pw, lay.credit.y, 26, SOFT, { mono: true }); }
        else { txt(pre, lay.credit.x, lay.credit.y, 26, SOFT); txt(REPO, lay.credit.x + pw, lay.credit.y, 26, SOFT, { mono: true }); }
        g.restore(); }
    }
    // film length, counted up to the real figure
    const sp = ramp(t, 2.6, 3.9);
    if (sp > 0) { const n = Math.round(SECS * eo(sp)); g.save(); g.globalAlpha *= clamp(sp * 3);
      txt(`${n} s`, lay.secs.x, lay.secs.y, 32, WHITE, { w: 700 }); g.restore(); }
    g.restore();
  }

  // timeline geometry, interpolated between the full layout (phase B) and the compact one (phase C)
  function tl(lay, c) {
    const a = lay.axis, p = lay.W < lay.H;
    if (p) { const y0 = lerp(a.y0, 150, c), y1 = lerp(a.y1, 336, c); return { p, x0: a.x0, y0, x1: a.x1, y1, pos: (u) => ({ x: a.x0, y: lerp(y0, y1, u) }) }; }
    const x0 = lerp(a.x0, 96, c), x1 = lerp(a.x1, 252, c), y = lerp(a.y0, 118, c); return { p, x0, y0: y, x1, y1: y, pos: (u) => ({ x: lerp(x0, x1, u), y }) };
  }

  function drawB(t, lay) {
    const grow = ramp(t, 4.9, 10.0), comp = sstep(ramp(t, 11.0, 12.6));
    const fadeIn = ramp(t, 4.9, 5.6); if (fadeIn <= 0) return;
    const T = tl(lay, comp), pp = T.p, e = (u) => T.pos(u);
    const s = e(0), en = e(1), cur = e(grow);
    // axis, drawn as the playhead moves, then the faint remainder
    g.save(); g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = rgba(LINE, 1); g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(en.x, en.y); g.stroke();
    g.strokeStyle = WHITE; g.shadowColor = 'rgba(255,255,255,0.5)'; g.shadowBlur = 10; g.lineWidth = 4; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(cur.x, cur.y); g.stroke(); g.restore();
    const wordsA = (1 - comp) * fadeIn;
    // versions: evenly spaced, lit as the playhead passes
    VERS.forEach((v, i) => { const u = (i + 1) / (VERS.length + 1), q = e(u), lit = sstep(ramp(grow, u - 0.02, u + 0.04)) * (1 - comp);
      if (lit <= 0) return; const pop = 1 + 0.5 * Math.exp(-ramp(grow, u, u + 0.12) * 5) * (grow > u ? 1 : 0);
      dot(q.x, q.y, 7 * pop, '#ffffff', lit);
      if (pp) txt(v, q.x + 40, q.y, 28, WHITE, { mono: true, glow: undefined }), 0; else txt(v, q.x, q.y + 46, 28, WHITE, { mono: true, align: 'center' }); });
    // redraw version labels with alpha (kept simple: the loop above draws opaque only when lit; apply fade by overdraw guard)
    // end ticks and labels
    const endTick = (q, time, words, wide, align, above, wa) => {
      g.save(); g.globalAlpha = fadeIn; g.strokeStyle = WHITE; g.lineWidth = 3; g.beginPath();
      if (pp) { g.moveTo(q.x - 14, q.y); g.lineTo(q.x + 14, q.y); } else { g.moveTo(q.x, q.y - 14); g.lineTo(q.x, q.y + 14); } g.stroke();
      dot(q.x, q.y, 6, MINT, fadeIn); g.restore(); };
    const sa = sstep(ramp(t, 4.9, 5.6)), ea = sstep(ramp(grow, 0.9, 1)) , ea2 = sstep(ramp(t, 9.6, 10.3));
    endTick(s); if (ea2 > 0.01 || t > 9.8) endTick(en);
    g.save();
    if (pp) {
      g.globalAlpha = sa; txt(T0, 100, s.y - 44, 28, WHITE, { mono: true }); g.globalAlpha = sa * wordsA; txt('first commit', 100 + 100, s.y - 44, 28, SOFT);
      g.globalAlpha = ea2; txt(T1, 100, en.y + 46, 28, WHITE, { mono: true }); g.globalAlpha = ea2 * wordsA; txt('draft approved by the cell', 100 + 100, en.y + 46, 28, SOFT);
    } else {
      g.globalAlpha = sa; txt(T0, s.x, s.y - 78, 28, WHITE, { mono: true }); g.globalAlpha = sa * wordsA; txt('first commit', s.x, s.y - 40, 28, SOFT);
      g.globalAlpha = ea2; txt(T1, en.x - 14 > 1100 ? 1216 : en.x, en.y - 78, 28, WHITE, { mono: true, align: comp < 0.5 ? 'right' : 'left' });
      g.globalAlpha = ea2 * wordsA; txt('draft approved by the cell', comp < 0.5 ? 1216 : en.x, en.y - 40, 28, SOFT, { align: comp < 0.5 ? 'right' : 'left' });
    }
    g.restore();
    // bracket and the one accent
    const bp = ramp(t, 10.0, 11.0) * (1 - comp);
    if (bp > 0) {
      g.save(); g.globalAlpha = sstep(bp); g.strokeStyle = AMBER; g.lineWidth = 4; g.lineCap = 'round';       if (pp) { const bx = 340; g.beginPath(); g.moveTo(bx - 14, s.y); g.lineTo(bx, s.y); g.lineTo(bx, en.y); g.lineTo(bx - 14, en.y); g.stroke(); g.shadowBlur = 0;
        const my = (s.y + en.y) / 2; txt('under two hours', bx + 28, my, 32, AMBER, { w: 700 });
      } else { const by = 372; g.beginPath(); g.moveTo(s.x, by - 14); g.lineTo(s.x, by); g.lineTo(en.x, by); g.lineTo(en.x, by - 14); g.stroke(); g.shadowBlur = 0;
        txt('under two hours', (s.x + en.x) / 2, by + 46, 32, AMBER, { w: 700, align: 'center' }); }
      g.restore();
    }
    return T;
  }

  function agentLight(i, t, lay) {
    const col = AGENT_COL[i], k0 = 12.4 + i * 2.1, k1 = k0 + 1.5, pp = lay.W < lay.H;
    // card geometry
    const C = pp ? { x: 200, y: 400 + i * 220, w: 464, h: 128 } : { x: i ? 800 : 340, y: 214, w: 416, h: 128 };
    const lt = pp ? { x: lay.axis.x0, y: C.y + 40 } : { x: C.x + 32 - 0, y: 118 };
    if (!pp) lt.x = C.x + 60;
    const ap = ramp(t, k0, k1), cp = ramp(t, k1 - 0.1, k1 + 0.9);
    if (ap <= 0) return;
    // the light arrives from outside the frame along a curve and settles on the line
    const from = pp ? { x: lay.W + 90, y: lt.y - 150 } : { x: lay.W + 80, y: lt.y - 40 }, e = eo(ap);
    const mid = pp ? { x: lt.x + 360, y: lt.y + 40 } : { x: lerp(from.x, lt.x, 0.5), y: lt.y - 110 };
    const x = (1 - e) * (1 - e) * from.x + 2 * (1 - e) * e * mid.x + e * e * lt.x, y = (1 - e) * (1 - e) * from.y + 2 * (1 - e) * e * mid.y + e * e * lt.y;
    // trail
    g.save(); for (let j = 1; j <= 14; j++) { const ee = eo(clamp(ap - j * 0.022)), tx = (1 - ee) * (1 - ee) * from.x + 2 * (1 - ee) * ee * mid.x + ee * ee * lt.x, ty = (1 - ee) * (1 - ee) * from.y + 2 * (1 - ee) * ee * mid.y + ee * ee * lt.y;
      glow(tx, ty, 16 - j, col, 0.28 * (1 - j / 15)); } g.restore();
    dot(x, y, 9, col, 1);
    if (cp <= 0) return;
    const pulse = 1 + 0.6 * Math.exp(-cp * 4);
    glow(lt.x, lt.y, 70 * pulse, col, 0.3 * cp);
    // the key card: mint outline, the id in the agent's colour, the signing fingerprint
    const cx = pp ? C.x : C.x, cy = pp ? C.y : C.y;
    g.save(); g.globalAlpha = sstep(cp); const sl = pp ? (1 - sstep(cp)) * -24 : 0;
    g.translate(sl, pp ? 0 : (1 - sstep(cp)) * 20);
    g.beginPath(); g.roundRect(cx, cy, C.w, C.h, 18); g.fillStyle = PANEL; g.fill();
    g.strokeStyle = MINT; g.lineWidth = 3; g.shadowColor = rgba(MINT, 0.6); g.shadowBlur = 14; g.stroke(); g.shadowBlur = 0;
    g.fillStyle = col; g.beginPath(); g.arc(cx + 30, cy + 42, 8, 0, 7); g.fill();
    txt(idOf(AG[i].agent), cx + 54, cy + 42, 28, col, { mono: true, w: 700 });
    const at = hhmm(AG[i].added); g.font = `400 26px ${MONO}`; const tw = g.measureText(at).width; txt(at, cx + C.w - 22 - tw, cy + 42, 26, SOFT, { mono: true });
    txt(AG[i].signing, cx + 26, cy + 92, 26, WHITE, { mono: true });
    g.restore();
    const lp = ramp(t, k1 + 0.5, k1 + 1.3);
    if (lp > 0) { g.save(); g.globalAlpha = sstep(lp); txt(AGENT_LAB[i], C.x + 4, C.y + C.h + 34, 26, SOFT); g.restore(); }
    // thread from the light to its card
    g.save(); g.globalAlpha = sstep(cp) * 0.9; g.strokeStyle = rgba(col, 0.8); g.lineWidth = 2.5; g.beginPath();
    if (pp) { g.moveTo(lt.x + 12, lt.y); g.lineTo(C.x, lt.y); } else { g.moveTo(lt.x, lt.y + 12); g.lineTo(lt.x, C.y); } g.stroke(); g.restore();
  }

  function drawC(t, lay, T) {
    const pp = lay.W < lay.H, comp = sstep(ramp(t, 11.0, 12.6)); if (comp <= 0) return;
    // the line carries on, a gap for the time between, then the later stretch
    const a0 = T.pos(1), yEnd = pp ? 860 : 0, xEnd = pp ? 0 : 1216;
    g.save(); g.globalAlpha = comp; g.lineCap = 'round';
    const run = ramp(t, 12.0, 14.0), run2 = ramp(t, 12.0, 16.4);
    g.strokeStyle = LINE; g.lineWidth = 3; g.setLineDash([2, 14]); g.beginPath();
    if (pp) { g.moveTo(a0.x, a0.y + 20); g.lineTo(a0.x, lerp(a0.y + 20, yEnd, 1)); } else { g.moveTo(a0.x + 20, a0.y); g.lineTo(lerp(a0.x + 20, xEnd, 1), a0.y); }
    g.stroke(); g.setLineDash([]);
    g.restore();
  }

  function frame(t, w, h) {
    const portrait = h > w, lay = portrait ? L.port : L.land, k = w / lay.W;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.setTransform(k, 0, 0, k, 0, 0);
    // ground: navy, deeper at the edges
    const bgG = g.createRadialGradient(lay.W / 2, lay.H * 0.4, 60, lay.W / 2, lay.H * 0.45, Math.max(lay.W, lay.H) * 0.75);
    bgG.addColorStop(0, '#142750'); bgG.addColorStop(0.55, NAVY); bgG.addColorStop(1, '#0a1630'); g.fillStyle = bgG; g.fillRect(0, 0, lay.W, lay.H);
    drawA(t, lay, k);
    const T = drawB(t, lay);
    if (T) drawC(t, lay, T);
    AG.forEach((_, i) => agentLight(i, t, lay));
    g.setTransform(1, 0, 0, 1, 0, 0);
    tex.needsUpdate = true; renderer.setSize(w, h, false); renderer.render(scene, cam);
  }

  return {
    render(t, w, h) { frame(reduced ? Math.min(t, 17.2) : t, w, h); },
    dispose() { geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); },
  };
}
