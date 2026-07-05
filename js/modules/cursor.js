/* ============================================================
   MODULE: CUSTOM CURSOR
   A lagged glow + a snappier dot follow the real cursor across
   the entire page. Skipped on touch devices (see isTouch).
   ============================================================ */

window.Site = window.Site || {};

Site.initCursor = function initCursor(isTouch){
  if(isTouch) return;

  var glow = document.getElementById('cursorGlow');
  var dot = document.getElementById('cursorDot');
  if(!glow || !dot) return;

  var mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  var glowX = mouseX, glowY = mouseY, dotX = mouseX, dotY = mouseY;

  window.addEventListener('mousemove', function(e){
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive:true });

  function tick(){
    glowX += (mouseX - glowX) * 0.09;
    glowY += (mouseY - glowY) * 0.09;
    dotX  += (mouseX - dotX) * 0.35;
    dotY  += (mouseY - dotY) * 0.35;

    glow.style.transform = 'translate(' + glowX + 'px,' + glowY + 'px)';
    dot.style.transform  = 'translate(' + dotX + 'px,' + dotY + 'px)';

    requestAnimationFrame(tick);
  }
  tick();
};
