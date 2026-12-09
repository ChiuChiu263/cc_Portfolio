const entries = [
  {id:'project-01',anchor:'canopy',kind:'butterfly',code:'Project 01',x:741,y:647},
  {id:'project-02',anchor:'branch',kind:'squirrel',code:'Project 02',x:389,y:1179},
  {id:'project-03',anchor:'pond',kind:'beaver',code:'Project 03',x:849,y:1877},
  {id:'about',anchor:'signpost',kind:'sign',code:'About Me',x:411,y:1919},
  {id:'project-04',anchor:'burrow',kind:'mouse',code:'Project 04',x:589,y:2517}
];

const markers = document.getElementById('markers');
const quick = document.getElementById('quick');
const index = quick.closest('details');
const detail = document.getElementById('detail');
const cover = document.getElementById('cover');
const content = document.getElementById('content');
let returnHash = null;
let opener = null;
let homeScroll = null;
let activeEntry = null;

for (const entry of entries) {
  const link = document.createElement('a');
  link.className = 'entry';
  link.id = entry.anchor;
  link.href = '#' + entry.id;
  link.style.left = entry.x / 12 + '%';
  link.style.top = entry.y / 28.6 + '%';
  link.innerHTML = character(entry.kind);
  link.setAttribute("aria-label", portfolio[entry.id].title);
  markers.append(link);
  const jump = document.createElement('a');
  jump.href = '#' + entry.anchor;
  jump.textContent = entry.id === 'about' ? portfolio[entry.id].title : entry.code + ' · ' + portfolio[entry.id].title;
  quick.append(jump);
}

function renderRoute() {
  const entry = entries.find(item => '#' + item.id === location.hash);
  if (!entry) {
    if (detail.open) {
      clearProjectMedia();
      activeEntry = null;
      detail.close();
      returnHash = null;
      opener?.focus({preventScroll:true});
      opener = null;
      if (homeScroll !== null) window.scrollTo({top:homeScroll, behavior:"instant"});
      homeScroll = null;
    }
    return;
  }
  if (activeEntry === entry.id && detail.open) return;
  clearProjectMedia();
  activeEntry = entry.id;
  cover.innerHTML = character(entry.kind);
  detail.dataset.kind = entry.kind;
  renderProject(entry);
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (entries.some(entry => '#' + entry.id === link.hash)) {
    event.preventDefault();
    returnHash = location.hash;
    homeScroll = scrollY;
    opener = link;
    history.pushState(null, '', link.hash);
    index.open = false;
    renderRoute();
    return;
  }
  if (quick.contains(link)) {
    index.open = false;
    document.getElementById(link.hash.slice(1))?.focus({preventScroll:true});
  }
});

function closeDetail() {
  if (returnHash !== null) {
    history.back();
    return;
  }
  const entry = entries.find(item => '#' + item.id === location.hash);
  history.replaceState(null, '', entry ? '#' + entry.anchor : '#top');
  renderRoute();
  if (entry) {
    const target = document.getElementById(entry.anchor);
    target.scrollIntoView();
    target.focus({preventScroll:true});
  }
}

detail.querySelector('.back').addEventListener('click', closeDetail);
detail.addEventListener('cancel', event => { event.preventDefault(); closeDetail(); });
detail.addEventListener('click', event => { if (event.target === detail) closeDetail(); });
window.addEventListener('hashchange', renderRoute);
window.addEventListener('popstate', renderRoute);
renderRoute();

const landscape = document.querySelector('.landscape');
const bird = document.getElementById('bird');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const layers = [
  {element:document.getElementById('far'), rate:.11},
  {element:document.getElementById('middle'), rate:.045},
  {element:document.getElementById('near'), rate:-.035}
];
let birdX = NaN;
let flapTimer;
let glideTimer;
let scheduled = false;
let previousScroll = scrollY;

landscape.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || motion.matches) return;
  if (Math.abs(event.clientX - birdX) > 1) {
    bird.style.setProperty('--face', event.clientX < birdX ? '-1' : '1');
  }
  birdX = event.clientX;
  bird.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
  document.body.classList.add('bird-on');
  bird.classList.add('flying');
  clearTimeout(flapTimer);
  flapTimer = setTimeout(() => bird.classList.remove('flying'), 145);
});
function hideBird() {
  birdX = NaN;
  document.body.classList.remove('bird-on');
}
landscape.addEventListener('pointerleave', hideBird);
window.addEventListener('blur', hideBird);
motion.addEventListener('change', hideBird);

window.addEventListener('scroll', () => {
  if (motion.matches || scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    const delta = scrollY - previousScroll;
    previousScroll = scrollY;
    for (const {element,rate} of layers) {
      element.style.setProperty('--drift', Math.min(scrollY, 2100) * rate + 'px');
    }
    if (!delta || !document.body.classList.contains('bird-on')) return;
    const direction = Math.sign(delta);
    bird.style.setProperty('--lift', direction * 20 + 'px');
    bird.style.setProperty('--angle', direction * 19 + 'deg');
    clearTimeout(glideTimer);
    glideTimer = setTimeout(() => {
      bird.style.removeProperty('--lift');
      bird.style.removeProperty('--angle');
    }, 180);
  });
}, {passive:true});
