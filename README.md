# Ning Tang's portfolio

A React and Vite multi-page site for [aaaaaaaaaaaxi.github.io](https://aaaaaaaaaaaxi.github.io/).

## Local development

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Open the URL printed by Vite.
Run `npm run build` and `npm run preview` to check the production files in `dist/`.

## Editing

- Clean routes and metadata live in `routes.json`. Vite generates directory indexes during the build. Old bookmarks redirect via the Pages fallback. Shared navigation and the homepage live in `src/main.jsx`.
- Edit project descriptions in `src/projects.json` and covers in `src/Work.jsx`. The first two linked projects appear on the homepage.
- Each case study has its own JSX file. Gaussian2Asset uses `Explorer.jsx`. VolOpera reads `motions.json`. Ink Rhythm loads the vendor renderer on demand.
- Keep image, model and vendor files in `assets/`. The build copies this tree with stable paths. Keep third-party license files with the renderer.
- The homepage point clouds are procedural illustrations. Drag horizontally or use the arrow keys to rotate them.

## GitHub Pages

Deployment uses GitHub Actions as the Pages source.
The workflow in `.github/workflows/pages.yml` builds on pushes to main or manual dispatch, then publishes only `dist/`.
