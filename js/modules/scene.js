/* ============================================================
   MODULE: 3D BACKGROUND DATA FIELD
   A page-wide constellation of points and connecting lines,
   rendered with three.js on a fixed full-viewport canvas.
   The camera dollies forward as the page scrolls, and nearby
   points are pulled gently toward the cursor.

   Requires window.THREE (loaded via CDN in index.html) to
   already exist — if it isn't available (e.g. offline), this
   module exits quietly and the rest of the site still works.
   ============================================================ */

window.Site = window.Site || {};

Site.initScene = function initScene(isTouch, reduceMotion){
  if(typeof THREE === 'undefined') return;

  var canvas = document.getElementById('bg-canvas');
  if(!canvas) return;

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 1, 4000);
  camera.position.set(0, 0, 260);

  var group = new THREE.Group();
  scene.add(group);

  /* ---- point field ---- */
  var COUNT = isTouch ? 420 : (reduceMotion ? 260 : 780);
  var SPREAD_X = 620, SPREAD_Y = 380, DEPTH = 2600;

  var positions = new Float32Array(COUNT * 3);
  var basePositions = new Float32Array(COUNT * 3);
  var colors = new Float32Array(COUNT * 3);

  var colGold = new THREE.Color(0xd6a756);
  var colTeal = new THREE.Color(0x4fd1c5);
  var colInk  = new THREE.Color(0x7d8794);

  for(var i = 0; i < COUNT; i++){
    var x = (Math.random() - 0.5) * SPREAD_X * 2;
    var y = (Math.random() - 0.5) * SPREAD_Y * 2;
    var z = -Math.random() * DEPTH;

    positions[i*3] = x; positions[i*3+1] = y; positions[i*3+2] = z;
    basePositions[i*3] = x; basePositions[i*3+1] = y; basePositions[i*3+2] = z;

    var c = Math.random();
    var col = c < 0.14 ? colGold : (c < 0.28 ? colTeal : colInk);
    colors[i*3] = col.r; colors[i*3+1] = col.g; colors[i*3+2] = col.b;
  }

  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  var mat = new THREE.PointsMaterial({
    size: 2.6,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });

  group.add(new THREE.Points(geo, mat));

  /* ---- constellation lines between nearby points (front layer only) ---- */
  var LINK_COUNT = Math.min(COUNT, 340);
  var maxLinksPerPoint = 3;
  var threshold = 150;
  var lineVerts = [];

  for(var a = 0; a < LINK_COUNT; a++){
    var linked = 0;
    for(var b = a + 1; b < LINK_COUNT && linked < maxLinksPerPoint; b++){
      var dx = basePositions[a*3]   - basePositions[b*3];
      var dy = basePositions[a*3+1] - basePositions[b*3+1];
      var dz = basePositions[a*3+2] - basePositions[b*3+2];
      var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
      if(dist < threshold){
        lineVerts.push(basePositions[a*3], basePositions[a*3+1], basePositions[a*3+2]);
        lineVerts.push(basePositions[b*3], basePositions[b*3+1], basePositions[b*3+2]);
        linked++;
      }
    }
  }

  var lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineVerts), 3));
  var lineMat = new THREE.LineBasicMaterial({ color: 0x4fd1c5, transparent:true, opacity:0.08 });
  group.add(new THREE.LineSegments(lineGeo, lineMat));

  /* ---- cursor tracking, normalized device coordinates ---- */
  var ndcX = 0, ndcY = 0;
  window.addEventListener('mousemove', function(e){
    ndcX = (e.clientX / window.innerWidth) * 2 - 1;
    ndcY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive:true });

  window.addEventListener('resize', function(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* ---- scroll fraction drives the camera dolly ---- */
  var scrollFrac = 0;
  function updateScrollFrac(){
    var h = document.documentElement;
    var max = (h.scrollHeight - h.clientHeight) || 1;
    scrollFrac = Math.min(1, Math.max(0, (h.scrollTop || document.body.scrollTop) / max));
  }
  document.addEventListener('scroll', updateScrollFrac, { passive:true });
  updateScrollFrac();

  var clock = new THREE.Clock();
  var enableInteraction = !reduceMotion;

  function animate(){
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();

    /* cinematic dolly through the field as the page scrolls */
    var targetZ = 260 - scrollFrac * (DEPTH - 400);
    camera.position.z += (targetZ - camera.position.z) * 0.06;

    /* gentle ambient rotation, always on */
    group.rotation.y = Math.sin(t * 0.05) * 0.06;
    group.rotation.x = Math.cos(t * 0.04) * 0.03;

    if(enableInteraction){
      /* mouse acts as a soft attractor on the plane nearest the camera */
      var depthRef = Math.abs(camera.position.z) + 240;
      var worldMouseX = ndcX * depthRef * 0.62;
      var worldMouseY = ndcY * depthRef * 0.38;

      var posAttr = geo.attributes.position.array;
      for(var p = 0; p < COUNT; p++){
        var ix = p*3, iy = p*3+1, iz = p*3+2;
        var bx = basePositions[ix], by = basePositions[iy], bz = basePositions[iz];

        var ddx = worldMouseX - bx;
        var ddy = worldMouseY - by;
        var dist2 = Math.sqrt(ddx*ddx + ddy*ddy);
        var influence = Math.max(0, 1 - dist2 / 260);
        influence = influence * influence;

        var targetX = bx + ddx * influence * 0.18;
        var targetY = by + ddy * influence * 0.18;

        posAttr[ix] += (targetX - posAttr[ix]) * 0.08;
        posAttr[iy] += (targetY - posAttr[iy]) * 0.08;
        posAttr[iz] = bz;
      }
      geo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }
  animate();
};
