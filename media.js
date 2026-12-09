const mediaRoot = 'public/media/';
const viewer = document.getElementById('media-viewer');
const viewerBody = viewer.querySelector('.viewer-body');
const viewerTitle = viewer.querySelector('h2');
const hoverPreview = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function showMedia(title, artwork) {
  viewerTitle.textContent = title;
  viewerBody.replaceChildren(artwork);
  viewer.showModal();
}

function resetViewer() {
  viewerBody.querySelector('video')?.pause();
  viewerBody.replaceChildren();
}

viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => {
  if (!viewer.open) resetViewer();
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

function imageSlot(path, alt, fallback) {
  const slot = element('div', '', 'media-frame');
  const notice = element('span', fallback, 'media-placeholder');
  slot.append(notice);
  if (!path) return slot;
  const image = element('img');
  image.alt = alt;
  image.hidden = true;

  image.addEventListener('load', () => {
    image.hidden = false;
    notice.hidden = true;
  });
  image.addEventListener('error', () => image.remove());
  slot.append(image);
  image.src = mediaRoot + path;
  return slot;
}

function videoCover(path) {
  const frame = element('div', '', 'media-frame');
  const notice = element('span', 'Cover unavailable', 'media-placeholder');
  frame.append(notice);
  if (!path) return frame;

  const cover = element('video', '', 'video-cover');
  cover.muted = true;
  cover.playsInline = true;
  cover.preload = 'metadata';
  cover.hidden = true;
  cover.setAttribute('aria-hidden', 'true');
  frame.append(cover);

  // Start after the opening and advance when a sample is nearly black.
  const fractions = [0.32, 0.53, 0.72, 0.88];
  const canvas = document.createElement('canvas');
  canvas.width = 24;
  canvas.height = 14;
  const pixels = canvas.getContext('2d', {willReadFrequently:true});
  let next = 0;
  let finished = false;

  function seek() {
    cover.currentTime = cover.duration * fractions[next++];
  }

  cover.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(cover.duration) && cover.duration > 0) seek();
  }, {once:true});
  cover.addEventListener('seeked', () => {
    if (finished) return;
    if (pixels && next < fractions.length) {
      try {
        pixels.drawImage(cover, 0, 0, canvas.width, canvas.height);
        const data = pixels.getImageData(0, 0, canvas.width, canvas.height).data;
        let lit = 0;
        for (let index = 0; index < data.length; index += 4) {
          const luma = 0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2];
          if (luma > 22) lit++;
        }
        if (lit < canvas.width * canvas.height * 0.12) {
          seek();
          return;
        }
      } catch (error) {
        // A file:// preview can deny pixel reads. The sampled frame still displays.
        if (error.name !== 'SecurityError') throw error;
      }
    }
    finished = true;
    cover.hidden = false;
    notice.hidden = true;
  });
  cover.addEventListener('error', () => cover.remove(), {once:true});
  cover.src = mediaRoot + path;
  return frame;
}

function videoCard(item) {
  const card = element('section', '', 'media-card');
  const play = element('button', '', 'media-action');
  play.type = 'button';
  play.setAttribute('aria-label', 'Open player: ' + item.title);
  const frame = videoCover(item.source);
  play.append(frame, element('span', 'Open player', 'media-button-label'));
  card.append(play, element('h3', item.title));
  if (item.description !== undefined) {
    card.append(element('p', item.description || 'Description pending.'));
  }

  function stopPreview() {
    const preview = frame.querySelector('.hover-preview');
    preview?.pause();
    preview?.remove();
  }

  play.addEventListener('pointerenter', event => {
    if (!item.preview || !hoverPreview.matches || event.pointerType !== 'mouse') return;
    const preview = element('video', '', 'hover-preview');
    preview.muted = true;
    preview.loop = true;
    preview.playsInline = true;
    preview.setAttribute('aria-hidden', 'true');
    preview.hidden = true;
    preview.addEventListener('playing', () => { preview.hidden = false; }, {once:true});
    preview.addEventListener('error', () => preview.remove(), {once:true});
    frame.append(preview);
    preview.src = mediaRoot + item.preview;
    preview.play().catch(() => preview.remove());
  });
  play.addEventListener('pointerleave', stopPreview);
  hoverPreview.addEventListener('change', stopPreview, {signal: mediaEvents.signal});

  play.addEventListener('click', () => {
    stopPreview();
    const player = element('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.setAttribute('aria-label', item.title);
    const unavailable = () => {
      const message = element('p', 'This video is unavailable. The file may be missing or in an unsupported format.', 'media-message');
      message.setAttribute('role', 'status');
      viewerBody.replaceChildren(message);
    };
    player.addEventListener('error', () => {
      if (viewerBody.contains(player)) unavailable();
    }, {once:true});
    showMedia(item.title, player);
    if (item.source) player.src = mediaRoot + item.source;
    else unavailable();
  });
  return card;
}

function imageCard(item, index) {
  const card = element('figure', '', index === 0 ? 'media-main' : '');
  const frame = imageSlot(item.source, item.alt || item.title, 'Image pending');
  const image = frame.querySelector('img');
  if (image) {
    image.addEventListener('load', () => {
      const zoom = element('button', '', 'media-action');
      zoom.type = 'button';
      zoom.setAttribute('aria-label', 'Enlarge: ' + item.title);
      frame.replaceWith(zoom);
      zoom.append(frame, element('span', 'Enlarge', 'media-button-label'));
      zoom.addEventListener('click', () => showMedia(item.title, image.cloneNode()));
    }, {once:true});
  }
  card.append(frame, element('figcaption', item.title));
  return card;
}

function section(title, value) {
  const block = element('section', '', 'detail-section');
  block.append(element('h3', title), typeof value === 'string' ? element('p', value) : value);
  return block;
}

let mediaEvents = new AbortController();

function clearProjectMedia() {
  mediaEvents.abort();
  mediaEvents = new AbortController();
  if (viewer.open) viewer.close();
  resetViewer();
  content.querySelectorAll('video').forEach(video => video.pause());
  content.replaceChildren();
}

function renderProject(entry) {
  const item = portfolio[entry.id];
  if (entry.id !== 'about') content.append(element('p', entry.code, 'kicker'));
  if (item.status) content.append(element('p', item.status, 'media-status'));
  const title = element('h2', item.title);
  title.id = 'detail-title';
  content.append(title);
  if (item.subtitle) content.append(element('p', item.subtitle, 'media-subtitle'));
  if (item.images?.length) {
    const gallery = element('div', '', 'image-grid');
    gallery.append(...item.images.map(imageCard));
    content.append(gallery);
  }
  if (item.videos?.length) {
    const gallery = element('div', '', item.videos.length > 1 ? 'video-grid' : 'video-feature');
    gallery.append(...item.videos.map(videoCard));
    content.append(gallery);
  }
  for (const [heading, copy] of Object.entries(item.sections || {})) {
    content.append(section(heading, copy || 'Details pending.'));
  }
  if (entry.id === 'about') {
    const address = element('a', item.email);
    if (item.email) address.href = 'mailto:' + item.email;
    content.append(
      section('Contact', item.email ? address : 'Contact details pending.'));
  }
}

viewer.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    viewer.close();
  }
});