import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./volopera.css";
import "./zhang-xu-viewer.css";
import "./gaussian2asset.css";
import "./site.css";
import Work from "./Work";
import Sculpture from "./Sculpture";

const page = location.pathname.split("/")[1] || "index";
const pages = {
  index: Home,
  project: () => <Work />,
  about: lazy(() => import("./about")),
  "side-quest": lazy(() => import("./SideQuest")),
  volopera: lazy(() => import("./volopera.jsx")),
  gaussian2asset: lazy(() => import("./gaussian2asset")),
  embgathering: lazy(() => import("./embgathering")),
  inkrhythm: lazy(() => import("./inkrhythm")),
};
const Page = pages[page] || Home;
const email = "mailto:ntang745@connect.hkust-gz.edu.cn";
const active = ["index", "about", "side-quest"].includes(page)
  ? page
  : "project";
function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="mono kicker">
            <i /> MPhil student · HKUST(GZ)
          </div>
          <h1>
            Ning Tang<span>.</span>
          </h1>
          <p>
            I study computational media and arts, with a focus on 3D
            reconstruction, immersive experiences and generative imagery.
          </p>
          <div className="actions">
            <a href="#work">
              Explore projects <span>↓</span>
            </a>
            <a href="/about/">
              About me <span>↗</span>
            </a>
          </div>
        </div>
        <Sculpture />
      </section>
      <Work featured />
    </>
  );
}
function Site() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar shell">
        <a className="brand" href="/">
          <svg width="34" height="32" viewBox="0 0 34 32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M0 29 8 3h7L7 29zm10 0 8-26h7l-8 26zm10 0 8-26h6l-8 26z"
            />
          </svg>
          Ning Tang
        </a>
        <nav>
          {[
            ["index", "Home"],
            ["project", "Projects"],
            ["about", "About"],
            ["side-quest", "Side Quest"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={id === "index" ? "/" : "/" + id + "/"}
              aria-current={active === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main
        id="main"
        className={
          page +
          " " +
          ([
            "index",
            "project",
            "about",
            "gaussian2asset",
            "side-quest",
          ].includes(page)
            ? "shell"
            : "paper")
        }
      >
        <Suspense fallback={<p className="shell">Loading…</p>}>
          <Page />
        </Suspense>
      </main>
      <footer className="shell">
        <span>© {new Date().getFullYear()} Ning Tang</span>
        <a href={email}>Email ↗</a>
        <a href="https://github.com/aaaaaaaaaaaxi">GitHub ↗</a>
      </footer>
    </>
  );
}
createRoot(document.querySelector("#root")).render(<Site />);
