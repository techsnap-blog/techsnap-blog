/* TechSnap 記事ページ v2：目次バー（.pv-tabs）で、いま読んでいる章のリンクに .is-current を付ける。
   「上端が目次バーの下（画面上から140px）を過ぎた最後の章」を現在の章とする。
   リンク先は scripts/article-v2-layout.mjs が付けた id（sec-N・pv-sec-N・pv-summary、または見出しに元からある id）。目次バーの横スクロールだけを動かし、ページは動かさない。 */
(function () {
  var nav = document.querySelector('.pv-tabs');
  if (!nav) return;
  var LINE = 140;
  var pairs = [];
  Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) pairs.push([el, a]);
  });
  if (!pairs.length) return;
  var current = null;
  function update() {
    var pick = null;
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i][0].getBoundingClientRect().top <= LINE) pick = pairs[i][1]; else break;
    }
    if (pick === current) return;
    if (current) { current.classList.remove('is-current'); current.removeAttribute('aria-current'); }
    current = pick;
    if (!pick) return;
    pick.classList.add('is-current');
    pick.setAttribute('aria-current', 'true');
    // 目次バーの中での位置（offsetLeft は基準の要素が場合で変わるので、画面上の位置の差で測る）
    var left = pick.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
    if (left < nav.scrollLeft || left + pick.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = left - 16;
  }
  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  update();
})();
