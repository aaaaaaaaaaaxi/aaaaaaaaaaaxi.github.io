import projects from "./projects.json";
const images = {
  Gaussian2Asset: "gaussian2asset/5-room.png",
  EmbGathering: "embgathering/project-preview.webp",
  "Ink Rhythm": "inkrhythm/experience-flow.webp",
};
function Cover({ title }) {
  if (title === "VolOpera")
    return (
      <div className="cover dancers">
        {[
          "opening-door",
          "cloud-hands",
          "orchid-fingers",
          "lyric-riding-through-street",
          "picking-flower",
        ].map((name) => (
          <img key={name} src={"/assets/volopera/" + name + ".webp"} alt="" />
        ))}
      </div>
    );
  return (
    <div className="cover">
      <img alt="" src={"/assets/" + images[title]} />
    </div>
  );
}
export default function Work({ featured = false }) {
  const shown = projects.filter((item) => item.url);
  const pending = projects.find((item) => !item.url);
  return (
    <section id="work">
      <div className="workTitle">
        {featured ? (
          <>
            <h2>Selected projects</h2>
            <a href="/project/">All projects ↗</a>
          </>
        ) : (
          <h1>Projects</h1>
        )}
      </div>
      <div className="workGrid">
        {(featured ? shown.slice(0, 2) : shown).map((p) => (
          <article key={p.title}>
            <a href={p.url}>
              <Cover title={p.title} />
              <div className="meta mono">{p.status}</div>
              <h2>
                {p.title}
                <span>↗</span>
              </h2>
            </a>
            <p>{p.summary}</p>
            <div className="tags">{p.tags.join("  /  ")}</div>
          </article>
        ))}
      </div>
      {!featured && (
        <article className="pending">
          <div className="meta mono">{pending.status}</div>
          <h2>{pending.title}</h2>
          <p>{pending.summary}</p>
          <div className="tags">{pending.tags.join("  /  ")}</div>
        </article>
      )}
    </section>
  );
}
