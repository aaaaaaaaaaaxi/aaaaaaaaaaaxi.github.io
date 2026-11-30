document.getElementById('year').textContent = new Date().getFullYear();

const track = document.getElementById('motion-track');
const previous = document.getElementById('motion-prev');
const next = document.getElementById('motion-next');
const counter = document.getElementById('motion-counter');
const cards = [...track.children];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateControls() {
  const bounds = track.getBoundingClientRect();
  const visible = cards.flatMap((card, index) => {
    const rect = card.getBoundingClientRect();
    const overlap = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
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
  const stride = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap);
  track.scrollBy({ left: direction * stride, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
track.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  } else if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    track.scrollTo({ left: event.key === 'Home' ? 0 : track.scrollWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
});

let drag = null;
track.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  drag = { x: event.clientX, scroll: track.scrollLeft };
  track.setPointerCapture(event.pointerId);
  track.classList.add('is-dragging');
});
track.addEventListener('pointermove', event => {
  if (drag) track.scrollLeft = drag.scroll + drag.x - event.clientX;
});
function endDrag() {
  drag = null;
  track.classList.remove('is-dragging');
  updateControls();
}
track.addEventListener('pointerup', endDrag);
track.addEventListener('pointercancel', endDrag);
track.addEventListener('lostpointercapture', endDrag);
track.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(track);
updateControls();
