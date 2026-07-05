/* ============================================================
   MODULE: RENDER PROJECTS
   Reads window.SITE_PROJECTS (js/data/projects.js) and builds
   the project cards inside #projects-list. This is the only
   place project markup is generated — edit the data file to
   change content, edit this file to change structure/markup.
   ============================================================ */

window.Site = window.Site || {};

Site.renderProjects = function renderProjects(){
  var list = document.getElementById('projects-list');
  if(!list || !window.SITE_PROJECTS) return;

  window.SITE_PROJECTS.forEach(function(project){
    list.appendChild(createProjectCard(project));
  });
};

function createProjectCard(project){
  var card = document.createElement('div');
  card.className = 'project-card reveal';
  card.setAttribute('data-tilt', '');

  var domain = document.createElement('div');
  domain.className = 'project-domain';
  domain.textContent = project.domain;
  card.appendChild(domain);

  var body = document.createElement('div');

  var title = document.createElement('div');
  title.className = 'project-title';
  title.textContent = project.title;
  body.appendChild(title);

  var role = document.createElement('div');
  role.className = 'project-role';
  role.textContent = project.role;
  body.appendChild(role);

  /* ----------------------------------------------------------
     Text description (bullet points) — this is what shows by
     default for every project today.
     ---------------------------------------------------------- */
  var pointsList = document.createElement('ul');
  pointsList.className = 'project-points';
  project.points.forEach(function(point){
    var li = document.createElement('li');
    li.textContent = point;
    pointsList.appendChild(li);
  });
  body.appendChild(pointsList);

  /* ----------------------------------------------------------
     FUTURE ENHANCEMENT — LIVE GUI DEMO (currently disabled)
     ----------------------------------------------------------
     To show a deployed project's real interface instead of the
     bullet list above:

       1. In js/data/projects.js, set this project's
          `deployedUrl` to the live URL.
       2. Uncomment the renderProjectMedia() function below AND
          the two lines that call it / hide the bullet list.
       3. Matching CSS already exists (commented) in
          css/05e-projects.css under
          ".project-demo-frame" / ".project-demo-launch" —
          uncomment that block too.

     Nothing else needs to change: the data file, this
     renderer, and the stylesheet are the only three places
     this feature touches.
     ----------------------------------------------------------

  if(project.deployedUrl){
    pointsList.style.display = 'none';
    body.appendChild(renderProjectMedia(project));
  }

  ---------------------------------------------------------- */

  var stack = document.createElement('div');
  stack.className = 'project-stack';
  project.stack.forEach(function(tech){
    var tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = tech;
    stack.appendChild(tag);
  });
  body.appendChild(stack);

  card.appendChild(body);
  return card;
}

/* ----------------------------------------------------------
   FUTURE — fully written, ready to uncomment when needed.
   Builds either an embedded <iframe> preview of the deployed
   app (demoType: "iframe") or a "Launch project" link
   (demoType: "link", safer for apps that block iframe embeds).
   ----------------------------------------------------------

function renderProjectMedia(project){
  if(project.demoType === 'iframe'){
    var frame = document.createElement('div');
    frame.className = 'project-demo-frame';
    var iframe = document.createElement('iframe');
    iframe.src = project.deployedUrl;
    iframe.loading = 'lazy';
    iframe.title = project.title + ' — live preview';
    frame.appendChild(iframe);
    return frame;
  }

  var launch = document.createElement('a');
  launch.className = 'project-demo-launch';
  launch.href = project.deployedUrl;
  launch.target = '_blank';
  launch.rel = 'noopener';
  launch.textContent = 'Launch project \u2192';
  return launch;
}

---------------------------------------------------------- */
