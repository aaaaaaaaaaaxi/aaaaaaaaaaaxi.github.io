import { useEffect, useRef, useState } from "react";
import { coast } from "./coast";
import "./side-quest.css";

const reviewImage = "/assets/side-quest/2026-year-in-review.png";
const guestImage = "/assets/side-quest/cp33-ann-guest.png";
const cpspImage = "/assets/side-quest/cpsp-ann-guest.jpg";

const notes = [
  {
    category: "Anime",
    title: "The quiet between stops",
    body: "An empty platform. A crossing bell. A few seconds of laundry moving in the wind. An anime can spend almost no time on a town and still make it feel like somewhere you’ve lived.",
    path: "M3 5h18v14H3z M6 2l6 3 6-3 M10 9l5 3-5 3z",
  },
  {
    category: "Manga",
    title: "A pause on the page",
    body: "A panel of blue sky can last a second or a minute. The artist draws the space between two lines of dialogue, and the reader decides how long the silence lasts.",
    path: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  },
  {
    category: "Games",
    title: "Taking the long way home",
    body: "The map points straight to the next objective. A path off to the left leads to a hill, a bench and a different arrangement of the town theme. That little detour is the idea behind this page.",
    path: "M8 5h8q4 0 5 5l1 7q-1 5-6-1H8q-5 6-6 1l1-7q1-5 5-5Z M6 11h5 M8.5 8.5v5 M15 12h.5 M17 10h.5",
  },
];
export default function SideQuest() {
  const ref = useRef(null);
  const [mode, choose] = useState(0);
  useEffect(() => {
    coast(ref.current, mode);
  }, [mode]);
  return (
    <>
      <section className="quest-head">
        <div>
          <h1>
            Side Quest<span>.</span>
          </h1>
          <p>A little corner for anime, manga and games.</p>
        </div>
        <div role="group" aria-label="Scene lighting" className="quest-modes">
          {["Day", "Dusk", "Night"].map((name, i) => (
            <button
              key={name}
              aria-pressed={i === mode}
              onClick={() => choose(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </section>
      <canvas
        className="coast"
        width="480"
        height="160"
        ref={ref}
        role="img"
        aria-label="Pixel art of a black cat watching a train pass along the coast."
      />
      <section className="quest-news" id="news" aria-labelledby="news-title">
        <h2 id="news-title">News</h2>
        <article>
          <time className="mono" dateTime="2026-12-21">Dec 21, 2026</time>
          <p>
            I’m working on my <strong>2026 year in review</strong>. I tried
            Figma for the layout this time, and I think it already looks so
            much better than last year’s!
          </p>
          <a className="news-preview" href={reviewImage} target="_blank" rel="noopener">
            <img
              src={reviewImage}
              width="635"
              height="810"
              alt="Figma draft of my 2026 year in review, arranged in four pastel columns by quarter"
            />
            <span>View full image ↗</span>
          </a>
        </article>
        <article>
          <time className="mono" dateTime="2026-12-16">Dec 16, 2026</time>
          <p>
            I’ll be contributing a <strong>guest illustration</strong> to
            Ann’s new manga for{" "}
            <a
              href="https://www.allcpp.cn/allcpp/event/event.do?event=7454"
              target="_blank"
              rel="noopener"
            >
              <strong>COMICUP 33 (CP33)</strong>
            </a>{" "}
            in Shanghai!
          </p>
          <a className="news-preview guest-preview" href={guestImage} target="_blank" rel="noopener">
            <img
              src={guestImage}
              width="633"
              height="895"
              alt="Black-and-white guest illustration for Ann’s manga showing two characters sharing a slice of cake"
            />
            <span>View full image ↗</span>
          </a>
        </article>
        <article>
          <time className="mono" dateTime="2025-10-06">Oct 6, 2025</time>
          <p>
            I’ll be contributing a <strong>guest illustration</strong> to
            Ann’s new manga for <strong>CPSP</strong> in Shanghai!
          </p>
          <a className="news-preview guest-preview" href={cpspImage} target="_blank" rel="noopener">
            <img
              src={cpspImage}
              width="3496"
              height="4960"
              loading="lazy"
              alt="Black-and-white line drawing of two characters with halos, one winking and pointing toward the other"
            />
            <span>View full image ↗</span>
          </a>
        </article>
      </section>
      <section className="quest-log">
        <h2>Quest log</h2>
        {notes.map(({ category, title, body, path }) => (
          <details key={category} name="quest">
            <summary>
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
              <span className="mono">{category}</span>
              <strong>{title}</strong>
              <span className="expand" aria-hidden="true">
                +
              </span>
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </section>
    </>
  );
}
