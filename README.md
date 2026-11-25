# Michael Oswald's Project Portfolio

Astro starter prototype. Requires Node.js 22 (or a compatible Astro 5 version) and npm.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Astro (normally http://localhost:4321).

## Content

Edit the Markdown files in `src/content/projects/`. To add a project, copy one, change its filename, number, title, category, summary, image and alt fields. The index and project route are generated automatically. Place real images in `public/images/` and update the image field. All initial SVG illustrations are placeholders, not actual build imagery. The About page is in `src/pages/about.astro`. Palette and responsive layout are in `src/styles/global.css`.

## Build

`npm run build` produces `dist/`; `npm run preview` previews it. Hosting is not yet configured. For a GitHub Pages project site, set Astro's `site` and `base` to match your actual account/repository before deploying. Audio, video and downloads can be added to project Markdown with HTML/links; dedicated gallery and 3D components are not yet implemented.
