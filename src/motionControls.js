const track = document.getElementById("motion-track");
const previous = document.getElementById("motion-prev");
const next = document.getElementById("motion-next");
const counter = document.getElementById("motion-counter");
const cards = [...track.children];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateControls() {
  const bounds = track.getBoundingClientRect();
  const visible = cards.flatMap((card, index) => {
    const rect = card.getBoundingClientRect();
    const overlap =
      Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
    return overlap > rect.width / 2 ? [index + 1] : [];
  });
  previous.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  if (visible.length) {
    const first = visible[0];
    const last = visible[visible.length - 1];
    counter.textContent = `${first === last ? first : `${first}–${last}`} / ${cards.length}`;
  }
}

function step(direction) {
  const stride =
    cards[0].getBoundingClientRect().width +
    parseFloat(getComputedStyle(track).gap);
  track.scrollBy({
    left: direction * stride,
    behavior: reducedMotion.matches ? "instant" : "smooth",
  });
}

previous.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
track.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    track.scrollTo({
      left: event.key === "Home" ? 0 : track.scrollWidth,
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  }
});

let drag = null;
function stride() {
  return (
    cards[0].getBoundingClientRect().width +
    parseFloat(getComputedStyle(track).gap)
  );
}
function releaseCapture(pointerId) {
  if (track.hasPointerCapture(pointerId))
    track.releasePointerCapture(pointerId);
}
track.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0))
    return;
  drag = {
    pointerId: event.pointerId,
    type: event.pointerType,
    x: event.clientX,
    y: event.clientY,
    lastX: event.clientX,
    scroll: track.scrollLeft,
    direction: null,
  };
  if (event.pointerType === "mouse") {
    event.preventDefault();
    track.setPointerCapture(event.pointerId);
  }
});
track.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag.lastX = event.clientX;
  if (!drag.direction) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
    drag.direction = Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
    if (drag.direction === "horizontal") {
      track.setPointerCapture(event.pointerId);
      track.classList.add("is-dragging");
    }
  }
  if (drag.direction === "horizontal") {
    if (event.cancelable) event.preventDefault();
    track.scrollLeft = drag.scroll - dx;
  }
});
function endDrag(event) {
  if (!drag || event.pointerId !== drag.pointerId) return;
  const ended = drag;
  drag = null;
  track.classList.remove("is-dragging");
  releaseCapture(ended.pointerId);
  if (ended.direction === "horizontal") {
    const distance = ended.x - ended.lastX;
    const size = stride();
    const threshold = Math.min(55, size * 0.15);
    const start = Math.round(ended.scroll / size);
    const offset =
      Math.abs(distance) >= threshold
        ? Math.sign(distance) *
          Math.max(1, Math.round(Math.abs(distance) / size))
        : 0;
    const target = Math.max(0, Math.min(cards.length - 1, start + offset));
    track.scrollTo({
      left: target * size,
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  }
  updateControls();
}
track.addEventListener("pointerup", endDrag);
track.addEventListener("pointercancel", endDrag);
track.addEventListener("lostpointercapture", (event) => {
  // Touch starts with implicit capture on the card. Its loss bubbles when
  // the track takes over; only loss of the track's own capture ends a drag.
  if (event.target === track) endDrag(event);
});
track.addEventListener(
  "wheel",
  (event) => {
    // Native horizontal trackpad scrolling remains unchanged; Shift + wheel
    // also works with a mouse that only provides a vertical wheel.
    if (event.shiftKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      track.scrollBy({ left: event.deltaY, behavior: "instant" });
    }
  },
  { passive: false },
);
track.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(track);
updateControls();
