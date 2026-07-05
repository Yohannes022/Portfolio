/* ============================================================
   MODULE: SCROLL PROGRESS BAR
   Fills the thin bar fixed to the top of the viewport as the
   visitor scrolls down the page.
   ============================================================ */

window.Site = window.Site || {};

Site.initProgress = function initProgress(){
  var bar = document.getElementById('progressBar');
  if(!bar) return;

  function update(){
    var h = document.documentElement;
    var scrollTop = h.scrollTop || document.body.scrollTop;
    var scrollable = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
    var pct = scrollable > 0 ? scrollTop / scrollable : 0;
    bar.style.width = Math.min(1, Math.max(0, pct)) * 100 + '%';
  }

  document.addEventListener('scroll', update, { passive:true });
  update();
};
