/* ============================================================
   MODULE: APPLY PROFILE DATA
   Reads window.SITE_PROFILE (js/data/profile.js) and fills in
   every element marked with [data-profile-href] or
   [data-profile-text] — so every email/phone/social/website/CV
   link on the page comes from one place.
   ============================================================ */

window.Site = window.Site || {};

Site.applyProfile = function applyProfile(){
  var profile = window.SITE_PROFILE;
  if(!profile) return;

  document.querySelectorAll('[data-profile-href]').forEach(function(el){
    var key = el.getAttribute('data-profile-href');
    if(profile[key]) el.setAttribute('href', profile[key]);
  });

  document.querySelectorAll('[data-profile-text]').forEach(function(el){
    var key = el.getAttribute('data-profile-text');
    if(profile[key]) el.textContent = profile[key];
  });
};
