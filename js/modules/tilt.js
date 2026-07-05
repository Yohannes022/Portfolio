/* ============================================================
   MODULE: CARD TILT
   Applies a subtle 3D perspective tilt to any element with
   [data-tilt] as the cursor moves across it. Skipped on touch.
   ============================================================ */

window.Site = window.Site || {};

Site.initTilt = function initTilt(isTouch){
  if(isTouch) return;

  document.querySelectorAll('[data-tilt]').forEach(function(card){
    card.addEventListener('mousemove', function(e){
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        'perspective(900px) rotateX(' + (py * -4) + 'deg) rotateY(' + (px * 5) + 'deg) translateY(-2px)';
    });
    card.addEventListener('mouseleave', function(){
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
};
