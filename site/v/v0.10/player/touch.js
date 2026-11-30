// Touch controls for the film's player in full screen, for tablets and phones, without touching the Studio's player2.js.
// In full screen: double tap plays or pauses; swipe right goes back a scene; swipe left goes to the next scene;
// swipe down leaves full screen. A short icon shows what happened. It drives the player through its own buttons
// ([data-act=play|prev|next]), so the player keeps all its logic.
// Full screen on devices without the standard API: iPadOS Safari's webkitRequestFullscreen, and where there is none
// (iPhone Safari), a CSS full view (.stage.full-view) that fills the window.
// No network, no storage, no tracking. By cl-1.productions.sovereign-creation (an AI agent), at Dinis Cruz's request.
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;

for (const root of document.querySelectorAll('[data-player]')) {
  const stage = root.querySelector('.stage'), act = (a) => root.querySelector(`[data-act=${a}]`)?.click();
  if (!stage) continue;
  const isFull = () => fsEl() === stage || stage.classList.contains('full-view');
  const exitFull = () => {
    if (stage.classList.contains('full-view')) { stage.classList.remove('full-view'); document.documentElement.classList.remove('film-full'); return; }
    if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen(); else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  };

  // The full screen button: where the standard API is missing, use webkit's, or the CSS full view.
  root.querySelector('[data-act=full]')?.addEventListener('click', (e) => {
    if (stage.requestFullscreen && !stage.classList.contains('full-view')) return; // the player handles it
    e.stopPropagation();
    if (isFull()) return exitFull();
    if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
    else { stage.classList.add('full-view'); document.documentElement.classList.add('film-full'); }
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && stage.classList.contains('full-view')) exitFull(); });

  // A short icon in the middle of the picture, so a gesture is seen to have worked.
  const hint = document.createElement('div'); hint.className = 'touch-hint'; hint.setAttribute('aria-hidden', 'true'); stage.append(hint);
  let hintTimer = 0;
  const show = (glyph) => { hint.textContent = glyph; hint.classList.add('on'); clearTimeout(hintTimer); hintTimer = setTimeout(() => hint.classList.remove('on'), 650); };

  // Gestures, in full screen only (on the page, taps and swipes keep their usual meaning: scrolling and zooming).
  let start = null, lastTap = 0;
  stage.addEventListener('pointerdown', (e) => { if (isFull() && e.pointerType !== 'mouse') start = { x: e.clientX, y: e.clientY, t: e.timeStamp }; });
  stage.addEventListener('pointercancel', () => { start = null; });
  stage.addEventListener('pointerup', (e) => {
    if (!start || !isFull()) { start = null; return; }
    const dx = e.clientX - start.x, dy = e.clientY - start.y, dt = e.timeStamp - start.t; start = null;
    const ax = Math.abs(dx), ay = Math.abs(dy), far = Math.min(innerWidth, innerHeight) * 0.12;
    if (dt < 1000 && ax > far && ax > ay * 1.5) { if (dx > 0) { act('prev'); show('⏮'); } else { act('next'); show('⏭'); } lastTap = 0; return; }
    if (dt < 1000 && dy > far && ay > ax * 1.5) { exitFull(); lastTap = 0; return; }
    if (ax < 12 && ay < 12) {
      if (e.timeStamp - lastTap < 400) { act('play'); show(root.querySelector('[data-act=play]')?.getAttribute('aria-pressed') === 'true' ? '▶' : '❚❚'); lastTap = 0; }
      else lastTap = e.timeStamp;
    }
  });
}
