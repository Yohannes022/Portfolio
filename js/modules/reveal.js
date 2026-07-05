/* ============================================================
   MODULE: REVEAL ON SCROLL
   Fades/lifts any element with class="reveal" into place the
   first time it enters the viewport. Safe no-op fallback for
   browsers without IntersectionObserver.
   ============================================================ */

window.Site = window.Site || {};

Site.initReveal = function initReveal(){
  var revealEls = document.querySelectorAll('.reveal');

  if(!('IntersectionObserver' in window)){
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -8% 0px' });

  revealEls.forEach(function(el){ io.observe(el); });
};
