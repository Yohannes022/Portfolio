/* ============================================================
   MAIN — ENTRY POINT
   Loaded last (after every module and data file). Detects the
   environment once, then boots each module in the order that
   respects their dependencies:

     1. renderProjects / applyProfile — must run first; they
                           build/fill the DOM that reveal.js and
                           tilt.js then attach to.
     2. progress / reveal / cursor / tilt — page interactions.
     3. scene           — heaviest module, started last.
   ============================================================ */

(function(){
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;

  document.addEventListener('DOMContentLoaded', function(){
    Site.renderProjects();
    Site.applyProfile();

    Site.initProgress();
    Site.initReveal();
    Site.initCursor(isTouch);
    Site.initTilt(isTouch);

    Site.initScene(isTouch, reduceMotion);
  });
})();
