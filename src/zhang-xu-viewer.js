const host = document.querySelector("#zhang-xu-viewer");
const stage = host.querySelector(".avatar-stage");
const loadButton = host.querySelector("[data-load]");
const resetButton = host.querySelector("[data-reset]");
const pauseButton = host.querySelector("[data-pause]");
const status = host.querySelector('[role="status"]');
const progress = host.querySelector("progress");
let avatar;
let paused = false;
let initialView;
let failed = false;

function resetView() {
  const { camera, controls } = avatar.viewer;
  camera.position.copy(initialView.position);
  controls.target.copy(initialView.target);
  controls.update();
  avatar.viewer.renderNextFrame = true;
}

loadButton.addEventListener("click", async () => {
  if (failed) {
    location.reload();
    return;
  }
  loadButton.disabled = true;
  progress.hidden = false;
  status.textContent = "Loading renderer…";
  let timeout;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) throw new Error("WebGL 2 is unavailable in this browser.");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const { GaussianSplatRenderer } = await import(
      /* @vite-ignore */ new URL(
        "/assets/vendor/lam-renderer-0.0.8.js",
        document.baseURI,
      ).href
    );
    status.textContent = "Downloading avatar…";
    await new Promise(async (resolve, reject) => {
      timeout = setTimeout(
        () =>
          reject(new Error("Loading timed out. Please reload and try again.")),
        120000,
      );
      try {
        avatar = await GaussianSplatRenderer.getInstance(
          stage,
          new URL(
            "/assets/inkrhythm/avatar/chatting_avatar_20260505115830.zip",
            document.baseURI,
          ).href,
          {
            backgroundColor: "0xffffff",
            getChatState: () => "Idle",
            downloadProgress: (value) => {
              progress.value = value * 0.65;
              status.textContent = `Downloading avatar… ${Math.round(value * 100)}%`;
            },
            loadProgress: (value) => {
              progress.value = 0.65 + value * 0.35;
              status.textContent = "Preparing Gaussian model…";
              if (value === 1) resolve();
            },
          },
        );
        if (!avatar) reject(new Error("The avatar could not be initialized."));
      } catch (error) {
        reject(error);
      }
    });
    avatar.viewer.initialCameraLookAt.set(0, 1.65, 0);
    avatar.viewer.setupControls();
    const { camera, controls } = avatar.viewer;
    camera.position.set(0, 1.65, 0.65);
    controls.update();
    avatar.viewer.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5),
    );
    initialView = {
      position: camera.position.clone(),
      target: controls.target.clone(),
    };
    // Keep orbiting around the head rather than allowing the model to drift offscreen.
    controls.enablePan = false;
    controls.minDistance = 0.4;
    controls.maxDistance = 2;
    controls.minAzimuthAngle = -Math.PI / 3;
    controls.maxAzimuthAngle = Math.PI / 3;
    controls.stopListenToKeyEvents();
    stage.setAttribute(
      "aria-label",
      "Interactive Gaussian avatar of Zhang Xu. Drag to rotate; scroll or pinch to zoom.",
    );
    host.classList.add("is-ready");
    loadButton.hidden = true;
    resetButton.disabled = false;
    pauseButton.disabled = false;
    status.textContent = "Drag to rotate · Scroll or pinch to zoom";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      pauseButton.click();
    resumeIfVisible();
  } catch (error) {
    console.error(error);
    avatar?.dispose();
    failed = true;
    status.textContent =
      "Preview could not load. Check your connection and that WebGL 2 is enabled, then reload.";
    loadButton.hidden = false;
    loadButton.disabled = false;
    loadButton.textContent = "Reload page";
  } finally {
    clearTimeout(timeout);
    progress.hidden = true;
  }
});

resetButton.addEventListener("click", resetView);
pauseButton.addEventListener("click", () => {
  paused = !paused;
  avatar.mixer.timeScale = paused ? 0 : 1;
  pauseButton.textContent = paused ? "Play animation" : "Pause animation";
  pauseButton.setAttribute("aria-pressed", String(paused));
});

// Stop GPU rendering when this section is offscreen or the tab is hidden.
let inView = true;
function updateVisibility() {
  if (!avatar?.viewer.selfDrivenModeRunning) return;
  if (document.hidden || !inView) {
    cancelAnimationFrame(avatar.viewer.requestFrameId);
    avatar.viewer.selfDrivenModeRunning = false;
  }
}
function resumeIfVisible() {
  if (
    host.classList.contains("is-ready") &&
    !failed &&
    avatar &&
    inView &&
    !document.hidden &&
    !avatar.viewer.selfDrivenModeRunning
  ) {
    avatar.clock.getDelta();
    avatar.render();
  }
  updateVisibility();
}
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  resumeIfVisible();
}).observe(stage);
document.addEventListener("visibilitychange", resumeIfVisible);
window.addEventListener("pagehide", (event) => {
  if (!event.persisted) avatar?.dispose();
});
window.addEventListener("pageshow", resumeIfVisible);
