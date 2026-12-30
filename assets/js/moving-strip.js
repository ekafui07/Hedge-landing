/**
 * HEDGE PENSIONS TRUST - MOVING STRIP
 * Rolls a row of logos or pictures along. Needs assets/css/moving-strip.css.
 */

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-roll]').forEach(initRoll);
});

// A strip that rolls along without stopping: the employer logos, and the house ideas.
function initRoll(strip) {
  const pause = strip.closest('section').querySelector('[data-roll-pause]');
  const track = strip.querySelector('.roll-track');
  const set = track.querySelector('.roll-set');
  const name = strip.dataset.roll; // "logos" or "houses", read out on the pause button
  const PIXELS_PER_SECOND = 45;
  strip.classList.add('is-rolling');

  // Enough copies to cover the screen, plus one to roll into. Only the first is read aloud.
  function fill() {
    const width = set.offsetWidth;
    const copies = Math.ceil(strip.offsetWidth / width) + 1;
    while (track.children.length < copies) {
      const copy = set.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
      track.append(copy);
    }
    track.style.setProperty('--roll-copies', track.children.length);
    track.style.setProperty('--roll-time', `${Math.round(width / PIXELS_PER_SECOND)}s`);
  }
  fill();
  window.addEventListener('resize', fill);

  // Fetch every picture shortly before the strip is reached, so none rolls in blank.
  const near = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    track.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
  }, { rootMargin: '800px 0px' });
  near.observe(strip);

  // Keyboard: go back to the first set and bring the logo in focus to the middle.
  strip.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    track.getAnimations().forEach(roll => { roll.currentTime = 0; });
    requestAnimationFrame(() => {
      const logo = event.target.getBoundingClientRect();
      strip.scrollLeft += logo.left + logo.width / 2 - strip.offsetWidth / 2;
    });
  });
  strip.addEventListener('focusout', event => {
    if (!strip.contains(event.relatedTarget)) strip.scrollLeft = 0;
  });

  pause.hidden = false;
  pause.addEventListener('click', () => {
    const paused = strip.classList.toggle('is-paused');
    const label = `${paused ? 'Play' : 'Pause'} the moving ${name}`;
    pause.setAttribute('aria-label', label);
    pause.title = label;
    pause.querySelector('.material-symbols-outlined').textContent = paused ? 'play_arrow' : 'pause';
  });
}
