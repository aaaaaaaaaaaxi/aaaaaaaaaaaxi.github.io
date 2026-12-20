const choices = document.querySelectorAll('[data-id]');
const angles = document.querySelectorAll('[data-view]');
const highlight = document.querySelector('#highlight');

function renderExample() {
  const selected = document.querySelector('[data-id][aria-pressed=true]');
  const {id, count} = selected.dataset;
  const view = document.querySelector('[data-view][aria-pressed=true]');
  const marked = highlight.getAttribute('aria-pressed') === 'true';
  const base = './assets/gaussian2asset/' + id + '-';
  const room = document.querySelector('#room');
  const object = document.querySelector('#object');
  room.src = base + (marked ? 'ctx.jpg' : 'room.png');
  room.alt = selected.textContent + (marked ? ' highlighted in the room' : ' in the room');
  object.src = base + view.dataset.view + '.jpg';
  object.alt = selected.textContent + ', ' + view.textContent.toLowerCase() + ' view';
  document.querySelector('#info').textContent = '#' + id.padStart(4, '0') + ' · ' + count + ' Gaussians';
}

for (const group of [choices, angles]) {
  for (const button of group) {
    button.addEventListener('click', () => {
      for (const item of group) item.setAttribute('aria-pressed', String(item === button));
      renderExample();
    });
  }
}
highlight.addEventListener('click', () => {
  highlight.setAttribute('aria-pressed', String(highlight.getAttribute('aria-pressed') !== 'true'));
  renderExample();
});
