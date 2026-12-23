// The gentle plan at its true speed: a question to one port, then 150 ms, 100 times. The plan with versions is refused, as the tool refuses it below level 3.
(function () {
  'use strict';
  const PORTS = 100, PAUSE = 150;
  const cells = [...document.querySelectorAll('.ports i')], tap = document.querySelector('.tap'), say = document.querySelector('.told');
  if (!cells.length || !tap) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const draw = (n) => cells.forEach((c, i) => c.classList.toggle('on', i < n));
  const tell = (k, n) => { say.textContent = say.dataset[k].replace('{n}', n).replace('{s}', (n * PAUSE / 1000).toFixed(1)); };
  const press = (b) => tap.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  function gentle() {
    if (still.matches) { draw(PORTS); tell('done'); return; }
    let t0 = 0, told = -1;
    draw(0); say.setAttribute('aria-live', 'off');
    const step = (t) => {
      t0 = t0 || t;
      const n = Math.min(PORTS, Math.floor((t - t0) / PAUSE));
      if (n !== told) { draw(n); tell('run', n); told = n; }
      if (n < PORTS) frame = requestAnimationFrame(step); else { say.setAttribute('aria-live', 'polite'); tell('done'); }
    };
    frame = requestAnimationFrame(step);
  }
  tap.addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan]'); if (!b) return;
    cancelAnimationFrame(frame); press(b);
    if (b.dataset.plan === 'gentle') gentle(); else { draw(0); say.setAttribute('aria-live', 'polite'); tell('no'); }
  });
  tap.hidden = false; press(null);
  // the tool opens in the language of this page
  document.querySelectorAll('[data-tool]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('falconot-lang', document.documentElement.lang); } catch (e) { /* storage is off, so the tool opens in English */ } }));
}());
