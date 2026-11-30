# Personal website

A buildless, responsive personal website, published with GitHub Pages.

Website: https://aaaaaaaaaaaxi.github.io/

## Edit the page

Edit `index.html` for the home page, `about.html` for the biography, and `project.html` for project descriptions. The VolOpera case study is in `volopera.html`, with project imagery in `assets/volopera/`. Shared styling lives in `styles.css`; `volopera.css` styles the research project pages. The EmbGathering page is in `embgathering.html`, with assets in `assets/embgathering/`. The top navigation switches between independent pages. No dependency installation or build command is required.

Keep project images in an `assets/` directory and use relative paths such as `./assets/project-cover.jpg`. Only publish materials you intend to share publicly.

## Preview

Run `python -m http.server 8000` from this directory, then open http://localhost:8000.

## Publish updates

Commit and push changes to `main`. GitHub Pages is configured to publish from the root of `main`; deployment progress appears in the repository’s Actions tab.

The local `output/` directory is ignored and is not part of the website.
