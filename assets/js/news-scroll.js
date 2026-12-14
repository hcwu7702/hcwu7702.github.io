// Limit the home-page News list to the newest three items; older ones scroll.
(function () {
  var VISIBLE = 3;
  // Fade the bottom edge while there are more items below.
  function update(list) {
    var more = list.scrollTop + list.clientHeight < list.scrollHeight - 4;
    list.classList.toggle('has-more', more);
  }
  function fit() {
    document.querySelectorAll('.side-news .news').forEach(function (list) {
      var items = list.querySelectorAll('li');
      if (items.length <= VISIBLE) { list.style.maxHeight = 'none'; return; }
      var top = items[0].offsetTop;
      var last = items[VISIBLE - 1];
      list.style.maxHeight = (last.offsetTop + last.offsetHeight - top) + 'px';
      update(list);
      if (!list.dataset.fadeBound) {
        list.dataset.fadeBound = '1';
        list.addEventListener('scroll', function () { update(list); }, { passive: true });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit);
  else fit();
  window.addEventListener('resize', fit);
})();
