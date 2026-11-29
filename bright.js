/* A soft light that follows the mouse over the tablecloth (mouse only, not touch). */
(function () {
  var root = document.querySelector('.lp3'); if (!root) return;
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var light = document.createElement('div'); light.className = 'br-cursor-light'; light.setAttribute('aria-hidden', 'true');
  root.insertBefore(light, root.firstChild);
  var x = 0, y = 0, queued = false;
  document.addEventListener('pointermove', function (e) {
    x = e.clientX; y = e.clientY; light.classList.add('is-on');
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; light.style.transform = 'translate(' + x + 'px,' + y + 'px)'; });
  });
  document.addEventListener('pointerleave', function () { light.classList.remove('is-on'); });
  document.documentElement.addEventListener('mouseleave', function () { light.classList.remove('is-on'); });
})();
