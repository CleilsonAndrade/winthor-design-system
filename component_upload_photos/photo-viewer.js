(() => {
  const trigger = document.querySelector('#photo-viewer-trigger');
  const dialog = document.querySelector('#photo-viewer');
  const viewport = dialog.querySelector('[data-image-viewport]');
  const image = dialog.querySelector('[data-viewed-image]');
  const less = dialog.querySelector('[data-less]');
  const more = dialog.querySelector('[data-more]');
  const fit = dialog.querySelector('[data-fit]');
  const levels = [1, 1.25, 1.5, 2, 3, 4];
  let zoom = 0;
  let drag = null;
  let downloadUrl;

  const layout = () => {
    if (!image.naturalWidth) return;
    const factor = Math.min(viewport.clientWidth / image.naturalWidth, viewport.clientHeight / image.naturalHeight);
    image.style.width = image.naturalWidth * factor * levels[zoom] + 'px';
    document.querySelector('[data-percent]').value = levels[zoom] * 100 + '%';
    less.disabled = fit.disabled = zoom === 0;
    more.disabled = zoom === levels.length - 1;
    viewport.style.cursor = zoom > 0 ? 'grab' : '';
  };
  const change = (next) => {
    zoom = Math.max(0, Math.min(levels.length - 1, next));
    layout();
  };

  trigger.addEventListener('click', () => {
    const url = trigger.querySelector('img').src;
    image.src = url;
    if (!downloadUrl) {
      const svg = decodeURIComponent(url.split(',')[1]);
      downloadUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    }
    dialog.querySelector('[data-download]').href = downloadUrl;
    dialog.querySelector('[data-new-tab]').href = downloadUrl;
    dialog.showModal();
    change(0);
    viewport.scrollTo(0, 0);
  });
  image.addEventListener('load', layout);
  window.addEventListener('resize', layout);
  less.addEventListener('click', () => change(zoom - 1));
  more.addEventListener('click', () => change(zoom + 1));
  fit.addEventListener('click', () => change(0));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus());
  viewport.addEventListener('keydown', (event) => {
    if (!['+', '=', '-', '0'].includes(event.key)) return;
    event.preventDefault();
    change(event.key === '0' ? 0 : zoom + (event.key === '-' ? -1 : 1));
  });
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || zoom === 0) return;
    drag = { x: event.clientX + viewport.scrollLeft, y: event.clientY + viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', (event) => {
    if (drag) viewport.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    viewport.addEventListener(event, () => { drag = null; });
  }
})();
