/**
 * HEDGE PENSIONS TRUST - ABOUT PAGE
 * Section links that follow the reader, and the clickable history and
 * "how your money is protected" panels, and the board tree.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSectionNav();
  document.querySelectorAll('[data-tabs]').forEach(initTabs);
  initBoardTree();
});

function initSectionNav() {
  const nav = document.getElementById('aboutNav');
  if (!nav) return;

  const track = nav.querySelector('ul');
  const links = Array.from(nav.querySelectorAll('a'));
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let current = null;
  let queued = false;

  function update() {
    queued = false;
    // The current section is the last one whose top has passed under the bar.
    const line = nav.getBoundingClientRect().bottom + 80;
    let index = -1;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= line) index = i;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) index = links.length - 1;
    if (links[index] === current) return;

    current = links[index];
    links.forEach(link => {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (current) track.scrollLeft = current.offsetLeft - (track.clientWidth - current.offsetWidth) / 2;
  }

  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}

function initTabs(root) {
  const list = root.querySelector('[role="tablist"]');
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const previous = root.querySelector('[data-tabs-previous]');
  const next = root.querySelector('[data-tabs-next]');
  let active = 0;

  function show(index) {
    active = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      tab.dataset.passed = String(i < index);
      panels[i].dataset.active = String(i === index);
    });
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === tabs.length - 1;
    // Keep the chosen tab in view where the row scrolls sideways, without moving the page.
    if (list.scrollWidth > list.clientWidth) {
      const tab = tabs[index];
      list.scrollTo({
        left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
  }

  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i)));
  list.addEventListener('keydown', event => {
    const target = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show((target + tabs.length) % tabs.length);
    tabs[active].focus({ preventScroll: true });
  });
  if (previous) previous.addEventListener('click', () => show(Math.max(0, active - 1)));
  if (next) next.addEventListener('click', () => show(Math.min(tabs.length - 1, active + 1)));
}

// Draws the board tree from the top down the first time it comes into view.
// The lines and the hover highlight are in assets/css/about.css.
function initBoardTree() {
  const tree = document.querySelector('.board-tree');
  if (!tree || !window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;

  tree.classList.add('is-waiting');
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    tree.classList.replace('is-waiting', 'is-growing');
  }, { rootMargin: '0px 0px -25% 0px' });
  observer.observe(tree);
}
