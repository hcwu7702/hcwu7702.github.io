// One-photo-at-a-time slideshow for the home sidebar.
// Auto-advances every 4 s (or data-delay ms), pauses on hover/focus, with arrows and dots.
(function () {
  var DEFAULT_DELAY = 4000;

  function setup(root) {
    var DELAY = parseInt(root.getAttribute("data-delay"), 10) || DEFAULT_DELAY;
    var slides = Array.prototype.slice.call(root.querySelectorAll('.slide'));
    if (slides.length < 2) return;
    var dotsBox = root.querySelector('.slideshow__dots');
    var current = 0, timer = null, paused = false;

    var dots = slides.map(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'slideshow__dot';
      d.setAttribute('aria-label', 'Show photo ' + (i + 1));
      d.addEventListener('click', function () { show(i); restart(); });
      dotsBox.appendChild(d);
      return d;
    });

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === current); });
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === current); });
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { if (!paused) show(current + 1); }, DELAY);
    }

    root.querySelector('.slideshow__btn--prev').addEventListener('click', function () { show(current - 1); restart(); });
    root.querySelector('.slideshow__btn--next').addEventListener('click', function () { show(current + 1); restart(); });
    ['mouseenter', 'focusin'].forEach(function (ev) { root.addEventListener(ev, function () { paused = true; }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { root.addEventListener(ev, function () { paused = false; }); });

    show(0);
    restart();
  }

  function init() { document.querySelectorAll('.slideshow').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
