import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, copyFileSync } from "node:fs";
import routes from "./routes.json";

const redirects = {
  "/index.html": "/",
  "/portfolio.html": "/project/",
  "/portfolio/": "/project/",
};
for (const path of Object.keys(routes)) {
  if (path !== "/") redirects[path.slice(0, -1) + ".html"] = path;
}

function shell(path, script, styles = []) {
  const { title, description } = routes[path];
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${description.replaceAll('"', "&quot;")}">
<meta name="theme-color" content="#fafaf8">
<title>${title}</title>
<link rel="canonical" href="https://aaaaaaaaaaaxi.github.io${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${styles.map((file) => '<link rel="stylesheet" href="/' + file + '">').join("\n")}
</head><body>
<script>if(location.pathname.endsWith('/index.html'))history.replaceState(null,'',${JSON.stringify(path)}+location.search+location.hash)</script>
<div id="root"></div><script type="module" src="${script}"></script>
</body></html>`;
}

// GitHub Pages serves this file for old bookmarks and genuinely missing routes.
const fallback = `<!doctype html><html lang="en"><meta charset="utf-8">
<title>Page not found | Ning Tang</title>
<script>
const target = ${JSON.stringify(redirects)}[location.pathname];
if(target) location.replace(target + location.search + location.hash);
</script>
<h1>Page not found</h1><a href="/">Return home</a></html>`;

export default defineConfig({
  appType: "mpa",
  plugins: [
    react(),
    {
      name: "portfolio-routes",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url.split("?")[0];
          const target = redirects[path] || (routes[path + "/"] && path + "/");
          if (target) {
            res.writeHead(302, {
              Location: target + req.url.slice(path.length),
            });
            return res.end();
          }
          if (!routes[path]) return next();
          try {
            const html = await server.transformIndexHtml(
              path,
              shell(path, "/src/main.jsx"),
            );
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
          } catch (error) {
            next(error);
          }
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = req.url.split("?")[0];
          const target = redirects[path] || (routes[path + "/"] && path + "/");
          if (!target) return next();
          res.writeHead(302, { Location: target + req.url.slice(path.length) });
          res.end();
        });
      },
      generateBundle(_, bundle) {
        const entry = Object.values(bundle).find(
          (file) => file.type === "chunk" && file.isEntry,
        );
        for (const path of Object.keys(routes)) {
          this.emitFile({
            type: "asset",
            fileName: path.slice(1) + "index.html",
            source: shell(path, "/" + entry.fileName, [
              ...entry.viteMetadata.importedCss,
            ]),
          });
        }
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: fallback,
        });
      },
      writeBundle({ dir }) {
        cpSync("assets", dir + "/assets", { recursive: true });
        copyFileSync("favicon.svg", dir + "/favicon.svg");
      },
    },
  ],
  build: { rollupOptions: { input: "src/main.jsx" } },
});
