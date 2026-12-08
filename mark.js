/* The CGS Labs mark (02, Paper), same geometry as anim.html.
   <svg class="mark" data-animate> draws itself C, G, S on load and on hover. */
(() => {
  const r = 26, k = 11, join = 9, gap = 14, tip = 3;
  const L = 50 - r, R = 50 + r, T = 50 - r, B = 50 + r, M = 50;
  const A = (rad, x, y, cw) => `A${rad} ${rad} 0 0 ${cw ? 1 : 0} ${x} ${y}`;
  const K = k + gap, l = L - gap, rr = R + gap, t = T - gap, b = B + gap;
  const ring = `M${rr} ${t + K + tip}L${rr} ${t + K}${A(K, rr - K, t)}L${l + K} ${t}${A(K, l, t + K)}L${l} ${b - K}${A(K, l + K, b)}L${rr - K} ${b}${A(K, rr, b - K)}L${rr} ${b - K - tip}`;
  const g = `M${R - k} ${T}L${L + k} ${T}${A(k, L, T + k)}L${L} ${B - k}${A(k, L + k, B)}L${R - k} ${B}${A(k, R, B - k)}` +
    `L${R} ${M + join}${A(join, R - join, M)}L${L + join} ${M}${A(join, L, M - join, 1)}`;
  const s = `M${R - k} ${T}L${L + k} ${T}${A(k, L, T + k)}L${L} ${M - join}${A(join, L + join, M)}L${R - join} ${M}${A(join, R, M + join, 1)}` +
    `L${R} ${B - k}${A(k, R - k, B, 1)}L${L + k} ${B}`;

  window.MARK_RING = ring;   // index.html draws its ripples from the same outline
  for (const svg of document.querySelectorAll('svg.mark')) {
    svg.setAttribute('viewBox', '6 6 88 88');
    svg.innerHTML =
      `<path class="m-echo" d="${ring}" pathLength="1"/><path class="m-ring" d="${ring}" pathLength="1"/>` +
      `<path class="m-g" d="${g}" pathLength="1"/><path class="m-s" d="${s}" pathLength="1"/>`;
    if (!svg.hasAttribute('data-animate')) continue;
    const play = () => { svg.classList.remove('play'); void svg.getBoundingClientRect(); svg.classList.add('play'); };
    play();
    svg.replay = () => { if (!svg.getAnimations({ subtree: true }).some(a => a.playState === 'running')) play(); };
    svg.addEventListener('click', () => svg.replay());
  }
})();
