export default function Page() {
  return (
    <>
      <section aria-labelledby="project-title" className="paper-heading">
        <h1 id="project-title">
          Embodied Gathering: Integrating Performative Interactions and
          Knowledge-Driven Agents for Virtual Living Heritage
        </h1>
        <p className="paper-subtitle">
          A VR System for Historical Literati Gatherings
        </p>
        <ul aria-label="Authors" className="paper-authors">
          <li>
            <a
              aria-label="You Zhou, ORCID"
              href="https://orcid.org/0009-0001-3177-432X"
            >
              You Zhou
            </a>
          </li>
          <li>
            <a
              aria-label="Rui Cao, ORCID"
              href="https://orcid.org/0009-0006-6182-1381"
            >
              Rui Cao
            </a>
          </li>
          <li>
            <a
              aria-label="Xingbei Chen, ORCID"
              href="https://orcid.org/0009-0003-0114-505X"
            >
              Xingbei Chen
            </a>
          </li>
          <li>
            <a
              aria-label="Xiaolin Zhu, ORCID"
              href="https://orcid.org/0009-0003-1305-0832"
            >
              Xiaolin Zhu
            </a>
          </li>
          <li>
            <a
              aria-label="Bingyuan Wang, ORCID"
              href="https://orcid.org/0009-0004-3117-3892"
            >
              Bingyuan Wang
            </a>
          </li>
          <li>
            <a
              aria-label="Ning Tang, ORCID"
              href="https://orcid.org/0009-0008-7357-1548"
            >
              <strong>Ning Tang</strong>
            </a>
          </li>
          <li>
            <a
              aria-label="Zeyu Wang, ORCID"
              href="https://orcid.org/0000-0001-5374-6330"
            >
              Zeyu Wang
            </a>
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
        <p className="project-status">JOCCH 2026</p>
      </section>
      <figure className="teaser">
        <a
          aria-label="Open full-size image: Historical paintings, 3D asset creation, and the reconstructed gathering scenes"
          href="/assets/embgathering/scene-reconstruction.webp"
          rel="noopener"
          target="_blank"
        >
          <img
            alt="Historical paintings, 3D asset creation, and the reconstructed gathering scenes"
            height="1434"
            src="/assets/embgathering/scene-reconstruction.webp"
            width="2560"
          />
        </a>
        <figcaption>
          Historical paintings inform the layout, architecture, furniture, and
          activities of the virtual gathering.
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
            The core value of living cultural heritage lies in dynamic group
            interactions and contextually embedded rituals. However, traditional
            virtual reality (VR) heritage applications tend to emphasize
            high-fidelity spatial reconstruction, often failing to convey these
            deeper social frameworks. Although embodied interaction is widely
            used to enhance immersion, physical actions can easily become
            decontextualized without historical guidance, which weakens their
            role in meaning construction. Grounded in dual coding theory,
            embodied cognition, and social agency theory, this study proposes
            the <em>Action-Context Synergistic Coding Framework</em>, which
            integrates embodied action mapping, spatial contextual
            reconstruction, and knowledge-driven digital literati agents. The
            framework is instantiated through <em>Embodied Gathering</em>, a VR
            system that reconstructs ancient Chinese literati gatherings through
            eight cultural activity scenes and four knowledge-driven agents. We
            conducted a 2 × 2 between-subjects experiment (N = 24) and adopted a
            mixed-methods analysis that combined spatial behavior telemetry,
            trajectory and dwell heat maps, cognitive maps, questionnaire
            measures, and interview data. The results suggest that digital
            literati helped improve social presence and understanding of
            cultural meanings, while embodied interaction supported the user's
            shift from passive viewing to active participation and the formation
            of action-related cultural anchors in spatial memory. When combined,
            the two components were associated with a more culturally directed
            pattern of socialized roaming and a trend toward greater gains in
            cultural closeness. In general, this study provides an integrative
            design framework for the digital reconstruction of complex cultural
            heritage as a social practice and offers an exploratory
            mixed-methods approach for evaluating spatial behavior, social
            presence, and cultural memory in virtual heritage experiences.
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
              aria-label="Open full-size image: System workflow for interaction, scene construction, character assets, and VR integration"
              href="/assets/embgathering/system-pipeline-white.webp?v=white2"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="System workflow for interaction, scene construction, character assets, and VR integration"
                height="1224"
                loading="lazy"
                src="/assets/embgathering/system-pipeline-white.webp?v=white2"
                width="2560"
              />
            </a>
            <figcaption>
              The system combines scene reconstruction, embodied activities,
              conversational characters, and VR interaction in Unity.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              <strong>Scene reconstruction:</strong> Spatial layouts and objects
              are cross-referenced against historical paintings and texts.
              AI-assisted concepts and initial assets are manually modeled,
              reviewed, and refined before integration into Unity.
            </p>
            <p>
              <strong>Embodied activities:</strong> Meta Quest 3 hand tracking
              and controllers map brush handling, Go-piece placement, and
              pitch-pot throwing to virtual actions and visual feedback.
            </p>
            <p>
              <strong>Character dialogue:</strong> Historical source materials
              and character-specific instructions are connected to Gemini 2.5
              Flash through Convai, which provides speech recognition, speech
              synthesis, and lip synchronization.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="framework-title"
        className="paper-section shaded"
        id="framework"
      >
        <div className="figure-width">
          <h2 id="framework-title">Action–Context Framework</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Action-Context Synergistic Coding Framework linking embodied actions and cultural context"
              href="/assets/embgathering/framework.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Action-Context Synergistic Coding Framework linking embodied actions and cultural context"
                height="915"
                loading="lazy"
                src="/assets/embgathering/framework.webp"
                width="2560"
              />
            </a>
            <figcaption>
              The framework links bodily participation with contextual
              explanations from historical source materials.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              Spatial reconstruction provides the setting for an activity.
              Embodied actions let visitors take part in it, while the digital
              literati explain its rules, historical context, and cultural
              meaning.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="environment-title"
        className="paper-section"
        id="environment"
      >
        <div className="figure-width">
          <h2 id="environment-title">Environment</h2>
          <p className="section-intro">
            The environment contains eight activity scenes. Visitors can move
            freely with controllers or use teleportation points to travel
            between them.
          </p>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Map of eight cultural scenes, teleportation controls, and controller-based free roaming"
              href="/assets/embgathering/environment.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Map of eight cultural scenes, teleportation controls, and controller-based free roaming"
                height="1940"
                loading="lazy"
                src="/assets/embgathering/environment.webp"
                width="2560"
              />
            </a>
            <figcaption>
              Poetry Singing, Go, Flower Appreciation, Tea Ceremony, Pitch-Pot,
              Calligraphy, Melody Listening, and Drifting Cups on a Meandering
              Stream.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              Four scenes include conversational agents: Wang Xizhi in
              Calligraphy, Su Shi in Go, Li Bai in Poetry Singing, and the
              fictional attendant Feibai in Pitch-Pot. The other scenes support
              observation and exploration of the surrounding landscape and
              cultural objects.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="interactions-title"
        className="paper-section shaded"
        id="interactions"
      >
        <div className="figure-width">
          <h2 id="interactions-title">Embodied Interactions</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Real and virtual gesture mapping for calligraphy, pitch-pot, and Go"
              href="/assets/embgathering/embodied-interactions.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Real and virtual gesture mapping for calligraphy, pitch-pot, and Go"
                height="1151"
                loading="lazy"
                src="/assets/embgathering/embodied-interactions.webp"
                width="2560"
              />
            </a>
            <figcaption>
              Tracked hand movements control virtual tools and objects in the
              calligraphy, pitch-pot, and Go activities.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              <strong>Calligraphy:</strong> A pinch gesture holds the brush. Its
              position is mapped onto a dynamic render texture, and the
              brush-tip height controls stroke width. A custom shader renders
              the ink marks.
            </p>
            <p>
              <strong>Go:</strong> Enlarged interaction colliders make small
              pieces easier to grasp. On release, local-coordinate mapping snaps
              each piece to a grid intersection. Separating piece transforms
              from the board hierarchy prevents distortion when the board is
              scaled.
            </p>
            <p>
              <strong>Pitch-Pot:</strong> Hand motion determines the arrow’s
              release direction and velocity. Unity physics applies gravity,
              drag, and spin, then provides hit-or-miss feedback.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="agents-title"
        className="paper-section"
        id="agents"
      >
        <div className="figure-width">
          <h2 id="agents-title">Digital Literati</h2>
          <figure className="pipeline-figure">
            <a
              aria-label="Open full-size image: Knowledge grounding, conversational speech, and the character modeling and animation pipeline"
              href="/assets/embgathering/digital-literati.webp"
              rel="noopener"
              target="_blank"
            >
              <img
                alt="Knowledge grounding, conversational speech, and the character modeling and animation pipeline"
                height="1324"
                loading="lazy"
                src="/assets/embgathering/digital-literati.webp"
                width="2560"
              />
            </a>
            <figcaption>
              Historical literature and CBDB records support character-specific
              dialogue. The avatar workflow uses Hyper3D, Blender, and Mixamo;
              Convai connects speech and lip synchronization.
            </figcaption>
          </figure>
          <div className="pipeline-notes reading-width">
            <p>
              Each agent has a separate character card defining identity, scene
              role, source materials, and response boundaries. Wang Xizhi
              discusses calligraphy, Su Shi explains Go, Li Bai exchanges
              poetry, and Feibai introduces pitch-pot rules and etiquette.
            </p>
            <p>
              Character concepts are developed from historical portraits and
              textual descriptions. Initial models are refined in Blender and
              rigged with Mixamo. Short animation loops, including idling,
              bowing, and clapping, accompany the dialogue.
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
