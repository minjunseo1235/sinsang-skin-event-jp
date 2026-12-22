document.addEventListener('error', (event) => {
  const image = event.target;
  if (image instanceof HTMLImageElement && image.dataset.local) {
    const fallback = image.dataset.local;
    delete image.dataset.local;
    image.src = fallback;
  }
}, true);

document.addEventListener('DOMContentLoaded', () => {
  const filters = document.querySelector('.filters');
  filters.hidden = false;
  const buttons = [...filters.querySelectorAll('button')];
  const items = [...document.querySelectorAll('.treatment')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      for (const item of items) item.hidden = category !== 'すべて' && item.dataset.category !== category;
      const total = items.filter(item => !item.hidden).length;
      document.querySelector('#result').textContent = category + '、' + total + '件の施術';
    });
  }
  const video = document.querySelector('video');
  const poster = new Image();
  poster.onload = () => { video.poster = poster.src; };
  poster.src = video.dataset.drivePoster;
});
