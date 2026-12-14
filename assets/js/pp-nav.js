// Project pages: highlight the section-nav link for the section on screen.
(function () {
  var nav = document.querySelector('.pp-nav');
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function update() {
    var y = nav.getBoundingClientRect().bottom + 40, cur = 0;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === cur); });
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// Keep every looping clip playing: start each one when it scrolls into view.
(function () {
  var vids = Array.prototype.slice.call(document.querySelectorAll('video[autoplay]'));
  if (!vids.length) return;
  function play(v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) play(e.target); });
    }, { threshold: 0.2 });
    vids.forEach(function (v) { io.observe(v); });
  }
  vids.forEach(function (v) { v.addEventListener('canplay', function () { play(v); }); play(v); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) vids.forEach(play); });
})();
