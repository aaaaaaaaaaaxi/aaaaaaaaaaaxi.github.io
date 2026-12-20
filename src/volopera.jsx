import motions from "./motions.json";
import { useEffect } from "react";
export default function Page() {
  useEffect(() => {
    import("./motionControls.js");
  }, []);
  return (
    <>
      <section aria-labelledby="project-title" className="paper-heading">
        <h1 id="project-title" lang="en">
          VolOpera: Immersive and Interactive Experiences with Volumetric
          Avatars for Huangmei Opera Understanding
        </h1>
        <p className="paper-subtitle">
          Volumetric Huangmei Opera and an Interactive Gaussian Avatar
        </p>
        <p className="project-status">2026 — Ongoing</p>
      </section>
      <figure className="teaser">
        <a
          aria-label="Open the full-size system overview"
          href="/assets/volopera/system-overview.webp"
          rel="noopener"
          target="_blank"
        >
          <img
            alt="A reconstructed historic stage, planar and volumetric opera presentations, and an interactive Gaussian avatar"
            height="1169"
            src="/assets/volopera/system-overview.webp"
            width="2560"
          />
        </a>
        <figcaption>
          VolOpera includes a reconstructed historic stage, a volumetric opera
          performance, and a Gaussian avatar that answers questions and
          demonstrates movements.
        </figcaption>
      </figure>
      <section
        aria-labelledby="abstract-title"
        className="paper-section shaded"
        id="abstract"
      >
        <div className="reading-width">
          <h2 id="abstract-title">Abstract</h2>
          <p>
            Traditional opera is an immersive and interactive experience with
            significant cultural value, but digitization mainly relies on video
            recordings lacking spatial and contextual qualities. We present
            VolOpera, a VR experience that integrates volumetric Huangmei Opera,
            a reconstructed historic stage, and an interactive Gaussian avatar
            to deepen cultural understanding. A between-participants study with
            54 non-experts compared a planar video, a volumetric video, and a
            volumetric video followed by an interactive avatar. Compared with
            the planar video condition, the volumetric video condition supported
            close, multi-perspective observation and yielded a higher sense of
            presence. User interaction with the avatar yielded higher subjective
            cultural understanding and explanation confidence than the
            volumetric video alone. Interviews suggested that the interactive
            avatar's dialogue and movement demonstrations helped viewers connect
            observed actions with cultural meanings and revisit unclear
            movements. Our study revealed the importance of{" "}
            <em>observational intimacy</em> and{" "}
            <em>on-demand cultural interpretation</em>, informing future design
            of digital opera experiences.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="pipeline-title"
        className="paper-section"
        id="pipeline"
      >
        <div className="figure-width">
          <h2 id="pipeline-title">Pipeline</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open the full-size technical pipeline"
              href="/assets/volopera/technical-pipeline.webp?v=white2"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="The pipeline includes 32-view performance reconstruction, SMPL-X Gaussian avatar training, speech recognition, knowledge retrieval, response generation, and motion selection"
                height="1642"
                loading="lazy"
                src="/assets/volopera/technical-pipeline.webp?v=white2"
                width="2560"
              />
            </a>
            <figcaption>
              Volumetric performance reconstruction, a parameter-driven avatar,
              and real-time dialogue. Select the image to open a larger view.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              <strong>Volumetric performance:</strong> A costumed performance is
              captured from 32 viewpoints, reconstructed frame by frame with
              DualGS, compressed, and played in Unity.
            </p>
            <p>
              <strong>Interactive avatar:</strong> Multi-view images of the
              performer in training attire and the corresponding SMPL-X
              parameters are used to train a WebAvatar model. Recorded motion
              sequences drive the avatar.
            </p>
            <p>
              <strong>Dialogue and motion:</strong> Speech recognition is
              followed by knowledge retrieval. Qwen generates an answer and a
              motion label; speech synthesis and motion retrieval run in
              parallel before playback in Unity.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="motion-title"
        className="paper-section shaded"
        id="motions"
      >
        <div className="figure-width">
          <h2 id="motion-title">Motion Examples</h2>
          <p className="section-intro">
            The 16 examples below show hand gestures, stage steps, and movements
            from selected excerpts. Swipe or drag sideways to browse.
          </p>
          <div
            aria-label="Browse motion examples"
            aria-roledescription="carousel"
            className="motion-carousel"
            role="region"
          >
            <div
              aria-label="16 motion examples. Use the left and right arrow keys to browse."
              className="motion-track"
              id="motion-track"
              tabIndex="0"
            >
              {motions.map(({ name, category, src, width }, i) => (
                <figure
                  key={src}
                  aria-label={`${i + 1} / ${motions.length}: ${name}`}
                  className="motion-card"
                  role="group"
                >
                  <div className="motion-image">
                    <img
                      alt={"Performer demonstrating " + name}
                      draggable="false"
                      height="900"
                      loading="lazy"
                      src={src}
                      width={width}
                    />
                  </div>
                  <figcaption>
                    <strong>{name}</strong>
                    <span>{category}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="motion-controls">
              <span
                aria-atomic="true"
                aria-live="polite"
                className="motion-counter"
                id="motion-counter"
              >
                1–3 / 16
              </span>
              <div className="motion-buttons">
                <button
                  aria-controls="motion-track"
                  aria-label="Previous motion"
                  disabled
                  id="motion-prev"
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="m14 6-6 6 6 6"></path>
                  </svg>
                </button>
                <button
                  aria-controls="motion-track"
                  aria-label="Next motion"
                  id="motion-next"
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="m10 6 6 6-6 6"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="return-link">
        <a href="/project/">Back to projects</a>
      </div>
    </>
  );
}
