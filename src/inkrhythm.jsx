import { useEffect } from "react";
export default function Page() {
  useEffect(() => {
    import("./zhang-xu-viewer.js");
  }, []);
  return (
    <>
      <section aria-labelledby="project-title" className="paper-heading">
        <h1 id="project-title">
          Ink Rhythm: Mutual Metaphorization of Calligraphy and Dance for
          Embodied Immersive Cultural Experience
        </h1>
        <p className="paper-subtitle">
          Calligraphy, Dance, and Body-Based Interaction
        </p>
        <ul aria-label="Authors" className="paper-authors">
          <li>
            <a href="mailto:ntang745@connect.hkust-gz.edu.cn">
              <strong>Ning Tang</strong>
            </a>
          </li>
          <li>
            <a href="mailto:txu560@connect.hkust-gz.edu.cn">Ting Xu</a>
          </li>
          <li>
            <a href="mailto:kzhangcma@hkust-gz.edu.cn">Kang Zhang</a>
          </li>
          <li>
            <a href="mailto:daveyip@ust.hk">David Kei-man Yip</a>
          </li>
          <li>
            <a href="mailto:zeyuwang@ust.hk">Zeyu Wang</a>
            <sup>
              <a aria-label="Corresponding author" href="#corresponding-author">
                *
              </a>
            </sup>
          </li>
        </ul>
        <p className="paper-author-note" id="corresponding-author">
          <sup>*</sup> <a href="mailto:zeyuwang@ust.hk">Corresponding author</a>
        </p>
        <p className="project-status">VINCI 2026 · Honorable Mention Award</p>
      </section>
      <figure className="teaser">
        <a
          aria-label="Open full-size image: Three interactions: talking to Zhang Xu, drawing ink strokes through movement, and animating a cursive character"
          href="/assets/inkrhythm/overview.webp"
          rel="noopener"
          target="_blank"
        >
          <img
            alt="Three interactions: talking to Zhang Xu, drawing ink strokes through movement, and animating a cursive character"
            height="911"
            src="/assets/inkrhythm/overview.webp"
            width="2560"
          />
        </a>
        <figcaption>
          The prototype combines cultural dialogue, motion-to-stroke generation,
          and motion-driven character animation.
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
            Chinese cursive calligraphy and classical Chinese dance exhibit
            strong structural parallels, both characterized by continuous
            motion, rhythmic variation, and embodied performance. This paper
            proposes the framework of mutual metaphorization, which treats dance
            and cursive script as parallel symbolic systems in which bodily
            movement and brush trajectory can be translated across media, and
            instantiates this framework through Ink Rhythm, an embodied method.
            The framework rests on a chain of three conceptual operations:
            treating Zhang Xu's cursive script as dance made visible; reflecting
            classical dance through user-driven character animation; and binding
            both directions to the learner's body so that cross-modal
            translation is itself an act of learning. Three coordinated
            technical modules realize these operations: a RAG-based digital
            persona of the Tang calligrapher Zhang Xu that anchors the
            experience in cultural narrative; a speed-responsive
            motion-to-stroke module that treats the body as the brush itself;
            and a pose-driven character animation module that makes a Chinese
            character from a classical cursive corpus dance in response to the
            learner's full-body movement. Together, they form a closed
            conceptual loop in which the learner's body operates as the medium
            of translation. By integrating embodied interaction with AI-powered
            calligraphy learning, the framework offers one approach to the
            transmission of gestural knowledge within intangible cultural
            heritage.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="avatar-title"
        className="paper-section shaded"
        id="avatar"
      >
        <div className="figure-width">
          <h2 id="avatar-title">Zhang Xu Digital Avatar</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Historical portrait, ink-style repainting, front-facing pose alignment, and Gaussian head reconstruction"
              href="/assets/inkrhythm/zhang-xu-avatar.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Historical portrait, ink-style repainting, front-facing pose alignment, and Gaussian head reconstruction"
                height="601"
                loading="lazy"
                src="/assets/inkrhythm/zhang-xu-avatar.webp"
                width="1507"
              />
            </a>
            <figcaption>
              A historical portrait is repainted and aligned to a frontal view
              before reconstruction as an animatable Gaussian head.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              The avatar is based on a Qing-dynasty portrait of Zhang Xu.
              FireRed-Image-Edit supports style transformation and pose
              alignment; LAM reconstructs an animatable Gaussian head from the
              resulting front-facing image.
            </p>
            <p>
              A retrieval-augmented knowledge base covers biography, artwork
              analysis, calligraphic theory, poetry, Tang cultural history,
              interpersonal relationships, critical reception, and frequently
              asked questions. Retrieved passages support responses in Zhang
              Xu’s voice.
            </p>
          </div>
          <div className="avatar-preview" id="zhang-xu-viewer">
            <div
              aria-label="Real-time Zhang Xu avatar preview"
              className="avatar-stage"
              role="img"
            >
              <span className="avatar-placeholder">
                Zhang Xu · Real-time Gaussian Avatar
                <br />
                Load the model to explore it in 3D.
              </span>
            </div>
            <div className="avatar-toolbar">
              <div className="avatar-actions">
                <button data-load="" type="button">
                  Load 3D avatar
                </button>
                <button
                  aria-pressed="false"
                  data-pause=""
                  disabled
                  type="button"
                >
                  Pause animation
                </button>
                <button data-reset="" disabled type="button">
                  Reset view
                </button>
              </div>
              <progress
                aria-label="Avatar loading progress"
                hidden
                max="1"
                value="0"
              ></progress>
              <p aria-live="polite" role="status">
                Interactive model preview · Loads on request · WebGL 2 required
              </p>
            </div>
          </div>
          <p className="avatar-credit">
            Rendered with LAM, following{" "}
            <a
              href="https://github.com/HumanAIGC-Engineering/OpenAvatarChat-WebUI"
              rel="noopener"
              target="_blank"
            >
              OpenAvatarChat-WebUI
            </a>
            . This preview shows the avatar’s idle animation.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="strokes-title"
        className="paper-section"
        id="strokes"
      >
        <div className="figure-width">
          <h2 id="strokes-title">Motion-to-Stroke Generation</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: A participant creates ink strokes by moving a hand in front of a large display"
              href="/assets/inkrhythm/motion-to-stroke.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="A participant creates ink strokes by moving a hand in front of a large display"
                height="971"
                loading="lazy"
                src="/assets/inkrhythm/motion-to-stroke.webp"
                width="1730"
              />
            </a>
            <figcaption>
              Hand movement is tracked in real time and converted into ink
              strokes on the display.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              MediaPipe tracks hand keypoints in the browser, and an HTML5
              Canvas displays their trajectories. Movement speed controls stroke
              width, while changes in direction determine turning points.
              Extending a finger starts drawing; opening the hand clears the
              canvas.
            </p>
            <p>
              Perfect Freehand smooths the tracked points and converts them into
              variable-width vector paths. Ink rendering adds variations along
              the trajectory.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="animation-title"
        className="paper-section shaded"
        id="animation"
      >
        <div className="figure-width">
          <h2 id="animation-title">Motion-to-Dance Animation</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Six aligned frames of human dance, skeletal motion, and animated cursive character deformation"
              href="/assets/inkrhythm/motion-to-dance.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Six aligned frames of human dance, skeletal motion, and animated cursive character deformation"
                height="1370"
                loading="lazy"
                src="/assets/inkrhythm/motion-to-dance.webp"
                width="2560"
              />
            </a>
            <figcaption>
              Human dance frames, extracted BVH skeletal motion, and the
              corresponding animated character are aligned across time.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              The animation pipeline follows Animated Drawings. Body keypoints
              are assigned to a character skeleton, and BVH motion sequences
              drive mesh deformation using as-rigid-as-possible shape
              manipulation.
            </p>
            <p>
              Participants can browse pre-generated animations based on the
              Chang’e Dunhuang dance dataset or use a camera to record their own
              movements. Pose estimation produces skeletal motion that drives
              the selected character.
            </p>
          </div>
        </div>
      </section>
      <div className="return-link">
        <a href="/project/">Back to projects</a>
      </div>
    </>
  );
}
