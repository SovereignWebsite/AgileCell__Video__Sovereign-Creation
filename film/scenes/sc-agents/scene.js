// Scene sc-agents (v0.7, on the shared object kit): named agents, each accountable (own signature, own repository), and a
// person's gate before anything leaves. 0-4.5 s the cell's folder opens and the agents come out as lights with their names,
// each with a small home folder (the film lead's has none, and says so); 4.5-9.7 s the lights gather in a row and each
// shows its key card, one at a time, so one card is always on screen; 8-11.5 s real commit chips stream in; 11.8-16 s the
// agents' draft, a film frame, leaves the folder, waits at a gate, and passes only once the person has approved.
// Every object is the kit's (../sc-kit/kit.js). Two layouts, 720x1280 and 1280x720. A lab scene component (see ../harness.js);
// render(t) is a pure function of t. Apache-2.0. By c.productions.
import { DATA } from '../sc-data/data.js';
import { C, FONT, MONO, drawFolder, drawLight, drawKeyCard, drawCommitChip, drawGate, drawFilmFrame } from '../sc-kit/kit.js';

export const meta = {
  id: 'sc-agents',
  title: 'Agents with names and keys',
  beat: 'A team of AI agents does the work; each has a name and its own signature, so every change shows who made it; agents draft, a person approves.',
  seconds: 12.4,
  sources: [{ title: "The cell's keys", url: 'https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/tree/dev/site/keys' }],
};

const COLS = [C.sky, C.lilac, C.rose, C.sand, C.sky, C.lilac];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, seg = (t, a, b) => sstep((t - a) / (b - a));
const eOut = (x) => 1 - Math.pow(1 - clamp(x), 3), eIn = (x) => Math.pow(clamp(x), 3);

const cell = DATA.this_cell, FILES = cell.files.filter((f) => !f.endsWith('/')).slice(0, 4), HERO = cell.repo.split('/')[1].split('__').pop();
const repos = DATA.agent_homes.repos.map((r) => r.split('/')[1]);
// the lights carry roles, as the cover does; the full real ids stay on key cards, commit chips and credits
const ROLE = { productions: 'film lead', design: 'designer', writer: 'writer', critic: 'critic', maestro: 'maestro', 'creative-director': 'creative director' };
const agents = cell.keys.slice(0, 5).map((k, i) => { const id = k.agent.split('@')[0], seg2 = id.replace(/^cl-1\./, '').toLowerCase(), part = id.split('.')[1];
  return { id, name: ROLE[part] || part, fp: k.signing.replace('sha256:', ''), col: COLS[i], repo: repos.find((r) => r.toLowerCase().includes(seg2)) || null }; });
// one chip per agent: its newest commit that is not a merge, oldest first
const commits = agents.map((a) => { const c = cell.commits.filter((c) => c.who === a.id && !/^Merge/.test(c.what)).pop(); return c && { sha: c.sha, utc: c.utc, a, who: c.who.replace(/\.sovereign-creation$/, '') }; })
  .filter(Boolean).sort((x, y) => x.utc.localeCompare(y.utc));

const AT = (i) => 0.2 + 0.4 * i; // an agent comes out of the folder
const KT = (i) => 2.9 + 0.46 * i; // its key card takes the card slot
const CT = (j) => 5.75 + 0.18 * j; // commit chip j arrives, once the last key card has gone (v0.10: first on 'change' 5.95)
const SLOT = [3, 1, 4, 0, 2]; // strip slot of agent i: productions, design, critic, writer, creative-director (long name in the middle)

const PORT = {
  W: 720, port: true, hero: { x: 360, y: 195, w: 380, h: 190 }, rows: { lx: 96, y0: 370, pitch: 90, fx: 616 }, r: 10,
  strip: (i) => { const s = SLOT[i]; return [[110, 235, 360, 485, 600][s], s % 2 ? 462 : 340]; },
  card: { x: 360, y: 640, w: 608 }, chips: { x: 360, y0: 590, pitch: 50 },
  gate: { x: 340, y: 683, w: 240 }, frame: { w: 180, h: 101, x: 340, y0: 590, y1: 612, y2: 790 },
};
const LAND = {
  W: 1280, port: false, hero: { x: 165, y: 250, w: 250, h: 140 }, rows: { lx: 470, y0: 84, pitch: 82, fx: 1130 }, r: 11,
  strip: (i) => [470, 84 + 82 * i],
  card: { x: 985, y: 170, w: 470 }, chips: { x: 940, y0: 212, pitch: 50 },
  gate: { x: 945, y: 360, w: 260 }, frame: { w: 150, h: 84, x: 945, y0: 150, y1: 285, y2: 440 },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2);
  scene.add(new THREE.Mesh(geo, mat));

  let avoid = [];
  function spark(S, a, b, p, col) { // a travelling dot with a short trail
    const e = eOut(p); for (let k = 0; k < 7; k++) { const q = clamp(e - k * 0.035); const px = lerp(a[0], b[0], q), py = lerp(a[1], b[1], q), near = avoid.some((r) => px > r[0] - 14 && px < r[2] + 14 && py > r[1] - 14 && py < r[3] + 14); if (near) continue; S.globalAlpha = (1 - k / 7) * 0.8 * (1 - seg(p, 0.8, 1)); S.fillStyle = col; S.beginPath(); S.arc(px, py, 6 - k * 0.5, 0, 7); S.fill(); } S.globalAlpha = 1;
  }

  function draw(t, w, h) {
    const port = h > w, O = port ? PORT : LAND, S = ctx;
    S.setTransform(1, 0, 0, 1, 0, 0); S.globalAlpha = 1; S.clearRect(0, 0, w, h); S.setTransform(w / O.W, 0, 0, w / O.W, 0, 0);
    const bg = S.createRadialGradient(O.W / 2, 500, 60, O.W / 2, 560, 1000); bg.addColorStop(0, '#142750'); bg.addColorStop(0.6, C.ground); bg.addColorStop(1, '#0a1630');
    S.fillStyle = bg; S.fillRect(0, 0, 1280, 1280); S.textBaseline = 'middle';
    const H = O.hero, R = O.rows, r = O.r;
    S.font = `500 24px ${MONO}`; avoid = agents.map((a, i) => { const st = O.strip(i), w = S.measureText(a.name).width; return O.port ? [st[0] - w / 2, st[1] + 40, st[0] + w / 2, st[1] + 68] : [st[0] + 36, st[1] - 25, st[0] + 36 + w + 60, st[1] + 25]; });
    // the cell's folder: open while the agents come out, and again as the draft leaves
    const open = 0.8 * seg(t, 0.05, 0.4) * (1 - seg(t, 2.2, 2.8)) + 0.6 * seg(t, 7.95, 8.55) * (1 - seg(t, 9.05, 9.65)); // v0.10: opens on 'draft' 8.16
    drawFolder(S, { x: H.x, y: H.y, w: H.w, h: H.h, label: HERO, sheets: FILES, open, signed: true, tone: 'main', seal: 'front', plate: false });

    // agents: lights with names and small home folders; in portrait the row then gathers into a zig-zag strip
    const mv = (i) => (O.port ? seg(t, 2.35 + 0.05 * i, 2.9 + 0.05 * i) : 0), fadeHome = 1 - seg(t, 2.4, 2.9);
    agents.forEach((a, i) => {
      const p = clamp((t - AT(i)) / 0.6); if (p <= 0) return;
      const ry = R.y0 + R.pitch * i, row = [R.lx, ry], st = O.strip(i), m = mv(i), e = eOut(p);
      const rp = [lerp(H.x, row[0], e), lerp(H.y, row[1], e)], pos = [lerp(rp[0], st[0], m), lerp(rp[1], st[1], m)];
      const pulse = Math.max(0.15, clamp(1 - Math.abs(t - KT(i) - 0.2) / 0.4), clamp(1 - Math.abs(t - (7.55 + 0.1 * i) - 0.2) / 0.4)), ph = t * 0.5 + i;
      const rowA = 1 - seg(m, 0, 0.2), al = sstep(p * 2.5);
      if (rowA > 0.01) {
        // the name pill shows only once the light is home in its row, so no pill crosses another row in flight
        const nk = seg(p, 0.8, 1);
        if (nk < 1) drawLight(S, { x: pos[0], y: pos[1], r, color: a.col, alpha: al * rowA * (1 - nk), pulse, phase: ph });
        const right = drawLight(S, { x: pos[0], y: pos[1], r, color: a.col, name: a.name, nameSize: 24, alpha: al * rowA * nk, pulse, phase: ph });
        const fa = seg(t, AT(i) + 0.4, AT(i) + 0.8) * rowA * fadeHome;
        if (fa > 0.01) {
          const fl = R.fx - 50;
          S.save(); S.globalAlpha = fa * 0.9; S.strokeStyle = C.sec; S.lineWidth = 2; S.setLineDash([2, 8]); S.lineCap = 'round'; S.beginPath(); S.moveTo(right + 10, ry); S.lineTo(fl - 8, ry); S.stroke(); S.restore();
          drawFolder(S, { x: R.fx, y: ry + 6, w: 96, h: 60, sheets: FILES, tone: a.repo ? 'main' : 'nohome', detail: 'low', alpha: fa });
          S.save(); S.globalAlpha = fa; S.textAlign = 'left'; S.textBaseline = 'middle';
          if (a.repo) { S.font = `400 24px ${MONO}`; S.fillStyle = '#ffffff'; S.fillText(a.repo, R.lx + 58, ry + 38); } else { S.font = `400 24px ${FONT}`; S.fillStyle = C.sec; S.fillText('no home repository yet', R.lx + 58, ry + 38); }
          S.restore();
        }
      }
      // gathering: the light travels bare; its name appears only once it is home in the strip (paths cross on the way)
      if (m > 0.15) { const lk = seg(m, 0.15, 0.4), nb = seg(m, 0.8, 1);
        if (nb < 1) drawLight(S, { x: pos[0], y: pos[1], r, color: a.col, alpha: lk * (1 - nb), pulse, phase: ph });
        if (nb > 0) drawLight(S, { x: pos[0], y: pos[1], r, color: a.col, name: a.name, nameBelow: true, alpha: lk * nb, pulse, phase: ph }); }
    });

    // 2.6 to 5.4 s: one key card on screen at a time (the signature proves who made a change)
    const K = O.card, kOut = 1 - seg(t, 5.4, 5.75); // v0.10: the last card holds through 'signature' 4.65
    agents.forEach((a, i) => {
      const al = seg(t, KT(i), KT(i) + 0.15) * (i < agents.length - 1 ? 1 - seg(t, KT(i + 1), KT(i + 1) + 0.15) : 1) * kOut; if (al <= 0.01) return;
      const slide = (1 - eOut((t - KT(i)) / 0.3)) * 20;
      drawKeyCard(S, { x: K.x, y: K.y + slide, w: K.w, file: `${a.id}.json`, fingerprint: a.fp, color: C.mint, alpha: al });
      if ((t - KT(i)) < 0.4) spark(S, O.strip(i), [K.x - K.w / 2 + 20, K.y], clamp((t - KT(i)) / 0.4), a.col);
    });

    // 5.5 to 8.1 s: one chip per agent, its newest real commit, signed
    const Q = O.chips, nC = commits.length, sh = seg(t, CT(nC - 1), CT(nC - 1) + 0.3), cOut = 1 - seg(t, 7.25, 7.55); // v0.10: in on 'change' 5.95, full by 6.8 s, held through 'who made it' to 7.25 s
    commits.forEach((c, j) => {
      let al = seg(t, CT(j), CT(j) + 0.25) * cOut; if (j === 0 && nC > 4) al *= 1 - sh; if (al <= 0.01) return;
      const y = Q.y0 + Q.pitch * (j - (nC > 4 ? sh : 0)), dx = (1 - eOut((t - CT(j)) / 0.3)) * 40;
      drawCommitChip(S, { x: Q.x + dx, y, sha: c.sha, agent: c.who, color: c.a.col, signed: true, alpha: al });
    });

    // 7.9 to 12.4 s: the agents draft; the frame drops to the gate; it passes once the person has approved
    const G = O.gate, F = O.frame, ga = seg(t, 8.65, 9.15), fa = seg(t, 7.95, 8.35) * (1 - seg(t, 11.15, 11.65)); // v0.10: frame on 'draft' 8.16, gate on 'a person' 8.86
    let fy = F.y0; if (t > 8.55) fy = lerp(F.y0, F.y1, eOut((t - 8.55) / 0.9)); if (t > 10.35) fy = lerp(F.y1, F.y2, eIn((t - 10.35) / 1.0)); // v0.10: passes on 'goes out' 10.56
    agents.forEach((a, i) => { const q = (t - (7.55 + 0.08 * i)) / 0.5; /* v0.10: on 'Agents' 7.76 */ if (q > 0 && q < 1) spark(S, O.strip(i), [F.x, F.y0], q, a.col); });
    if (ga > 0) drawGate(S, { x: G.x, y: G.y, w: G.w, open: seg(t, 10.0, 10.6), approved: t >= 9.1, who: 'a person approves', alpha: ga });
    if (fa > 0.01) drawFilmFrame(S, { x: F.x, y: fy, w: F.w, h: F.h, alpha: fa });
  }

  return {
    render(t, w, h) {
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; renderer.setSize(w, h, false); }
      draw(reduced ? 9.6 : clamp(t, 0, meta.seconds), w, h); tex.needsUpdate = true; renderer.render(scene, camera);
    },
    dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); },
  };
}
