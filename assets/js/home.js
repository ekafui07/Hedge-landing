/**
 * HEDGE PENSIONS TRUST - HOMEPAGE
 * The moving opening section, the house whose lights come on, and the quick rise
 * as sections come into view. The moving logos are in moving-strip.js.
 */

document.addEventListener('DOMContentLoaded', () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initHero(still);
  initDayNight(still);
  if (!still) initRise();
});

function initHero(still) {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const PUSH_MS = 400; // how fast one photo pushes the last one out
  const photos = Array.from(hero.querySelectorAll('.hero-photo'));
  const words = Array.from(hero.querySelectorAll('.hero-word'));
  const tabs = Array.from(hero.querySelectorAll('.hero-tab'));
  const pause = hero.querySelector('[data-hero-pause]');
  let active = 0;
  let pausedByUser = false;

  // Only the first photo loads with the page. The rest follow once it has finished.
  const loadRest = () => photos.forEach(photo => {
    const image = photo.querySelector('img[data-src]');
    if (!image) return;
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
  });
  if (document.readyState === 'complete') loadRest();
  else window.addEventListener('load', loadRest, { once: true });

  function show(index) {
    const next = (index + photos.length) % photos.length;
    if (next === active) return;
    loadRest();

    const leaving = photos[active];
    const arriving = photos[next];
    // The first photo arrives from the left, the second from the right, and so on.
    const side = next % 2 ? 1 : -1;

    photos.forEach(photo => {
      photo.getAnimations().forEach(animation => animation.cancel());
      photo.classList.remove('is-active', 'is-leaving');
    });
    arriving.classList.add('is-active');
    words.forEach((word, i) => word.classList.toggle('is-active', i === next));
    tabs.forEach((tab, i) => {
      if (i === next) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
    active = next;
    if (still) return;

    hero.classList.add('is-moving');
    leaving.classList.add('is-leaving');
    const timing = { duration: PUSH_MS, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' };
    arriving.animate([{ transform: `translateX(${side * 100}%)` }, { transform: 'none' }], timing);
    leaving.animate([{ transform: 'none' }, { transform: `translateX(${side * -100}%)` }], timing)
      .onfinish = () => leaving.classList.remove('is-leaving');
  }

  function updatePause() {
    hero.classList.toggle('is-paused', pausedByUser || document.hidden);
    const label = pausedByUser ? 'Play the moving pictures' : 'Pause the moving pictures';
    pause.setAttribute('aria-label', label);
    pause.title = label;
    pause.querySelector('.material-symbols-outlined').textContent = pausedByUser ? 'play_arrow' : 'pause';
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    // The line under the slide's name is the timer: when it is full, move on.
    tab.addEventListener('animationend', event => {
      if (event.animationName === 'hero-progress') show(active + 1);
    });
  });
  pause.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    updatePause();
  });
  document.addEventListener('visibilitychange', updatePause);

  // Stop the slides changing while someone moves through the buttons by keyboard.
  hero.querySelector('.hero-words').addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    pausedByUser = true;
    updatePause();
  });

  let startX = 0;
  let startY = 0;
  hero.addEventListener('touchstart', event => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    const x = event.changedTouches[0].clientX - startX;
    const y = event.changedTouches[0].clientY - startY;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) show(active + (x < 0 ? 1 : -1));
  }, { passive: true });

  if (still) pause.hidden = true;
  updatePause();
  hero.classList.add('is-ready');
}

// One house, two pictures. Its lights come on once, when most of it is on the screen.
function initDayNight(still) {
  const house = document.querySelector('[data-day-night]');
  if (!house) return;

  const group = house.querySelector('[data-day-night-buttons]');
  const buttons = Array.from(group.querySelectorAll('button')); // day, night
  const night = house.querySelector('.house-night');
  let chosen = false;

  function show(isNight) {
    house.classList.toggle('is-night', isNight);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(Boolean(i) === isNight)));
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => {
    chosen = true;
    show(Boolean(i));
  }));
  group.hidden = false;
  if (still) return;

  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    await Promise.all([night.decode().catch(() => {}), new Promise(done => setTimeout(done, 1200))]);
    if (!chosen) show(true);
  }, { threshold: 0.6 });
  observer.observe(house);
}

function initRise() {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
      observer.unobserve(entry.target);
      entry.target.style.animationDelay = `${i * 70}ms`;
      entry.target.classList.replace('is-below', 'is-rising');
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-rise]').forEach(item => {
    if (item.getBoundingClientRect().top < window.innerHeight) return;
    item.classList.add('is-below');
    observer.observe(item);
  });
}
