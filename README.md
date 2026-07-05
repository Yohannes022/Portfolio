# Yohannes Tesfaye — Personal Portfolio

A cinematic, minimalist personal website for Yohannes Tesfaye — AI & Data
Intelligence Engineer based in Addis Ababa, Ethiopia.

**Live site:** _add your Netlify URL here after deploying_

## Highlights

- Page-wide 3D data-field background (three.js) — particles and connecting
  lines that the camera dollies through as you scroll, and that respond to
  cursor movement everywhere on the page, not just the hero.
- Custom cursor trail + 3D tilt on project cards.
- Fully static — no build step, no dependencies to install. Opens directly
  from disk or deploys as-is to any static host.
- Content is data-driven: projects live in `js/data/projects.js`, contact
  and profile links live in `js/data/profile.js`. Edit those two files to
  update the site's content without touching HTML/CSS.
- Downloadable CV (PDF) bundled at `files/Yohannes_Tesfaye_CV.pdf`.

## Project structure

index.html
css/           → one stylesheet per concern (tokens, base, sections, etc.)
js/data/       → editable content: projects.js, profile.js
js/modules/    → one file per feature (scene, cursor, tilt, reveal, ...)
js/main.js     → boots every module in the right order
files/         → downloadable assets (CV PDF)

## Local preview

No install needed — just open `index.html` in a browser. For live-reload
during editing, any static server works, e.g.:

```bash
npx serve .
```

## Deployment

This is a static site: the publish directory is the project root, and
there is no build command. See the deployment guide provided alongside
this project for step-by-step GitHub + Netlify instructions.

## Updating content later

- **New project / edit a project:** edit `js/data/projects.js`.
- **Live demo for a project:** see the commented instructions inside
  `js/data/projects.js` and `js/modules/renderProjects.js`.
- **Contact info, socials, live site URL, CV file:** edit
  `js/data/profile.js`.
