/**
 * HEDGE PENSIONS TRUST - CONTACT & REGIONAL MAP LOGIC
 * Regional Map, Inquiry Form Submission & FAQ Accordion
 */

document.addEventListener('DOMContentLoaded', () => {
  initHqPhotoGallery();
  initRegionMap();
  initContactInquiryForm();
  initFaqAccordions();
});

// 0. Interactive Headquarters & Service Experience Center Photo Gallery
function initHqPhotoGallery() {
  const gallery = document.getElementById('hqPhotoGallery');
  const mainImg = document.getElementById('hqGalleryMainImg');
  const badgeText = document.getElementById('hqGalleryBadgeText');
  const titleEl = document.getElementById('hqGalleryTitle');
  const captionEl = document.getElementById('hqGalleryCaption');
  const counterEl = document.getElementById('hqGalleryCounter');
  const prevBtn = document.getElementById('hqGalleryPrev');
  const nextBtn = document.getElementById('hqGalleryNext');
  const thumbs = Array.from(document.querySelectorAll('.hq-gallery-thumb'));

  if (!gallery || !mainImg || !thumbs.length) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + thumbs.length) % thumbs.length;
    const activeThumb = thumbs[currentIndex];
    const src = activeThumb.getAttribute('data-src');
    const alt = activeThumb.getAttribute('data-alt');
    const badge = activeThumb.getAttribute('data-badge');
    const title = activeThumb.getAttribute('data-title');
    const caption = activeThumb.getAttribute('data-caption');

    if (src) mainImg.src = src;
    if (alt) mainImg.alt = alt;
    if (badgeText && badge) badgeText.textContent = badge;
    if (titleEl && title) titleEl.textContent = title;
    if (captionEl && caption) captionEl.textContent = caption;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${thumbs.length}`;

    thumbs.forEach((btn, idx) => {
      const isSelected = idx === currentIndex;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('border-2', isSelected);
      btn.classList.toggle('border-brand-gold-bright', isSelected);
      btn.classList.toggle('ring-2', isSelected);
      btn.classList.toggle('ring-brand-gold-bright/30', isSelected);
      btn.classList.toggle('shadow-sm', isSelected);
      btn.classList.toggle('border', !isSelected);
      btn.classList.toggle('border-surface-border', !isSelected);
      btn.classList.toggle('opacity-80', !isSelected);
    });
  }

  thumbs.forEach((btn, idx) => {
    btn.addEventListener('click', () => showSlide(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
  }

  gallery.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showSlide(currentIndex + 1);
    }
  });
}

// 1. Interactive Ghana Map: tap a region to pop up its secretariat
// Without JavaScript each region links to its office, which CSS shows via :target.
function initRegionMap() {
  const map = document.getElementById('regionMap');
  const popup = document.getElementById('regionPopup');
  if (!map || !popup) return;

  const popupBody = popup.querySelector('.region-popup__body');
  const lift = map.querySelector('.region-map__lift');
  const leader = map.querySelector('.region-map__leader path');
  const regions = Array.from(map.querySelectorAll('.region-map__region'));
  const markers = Array.from(map.querySelectorAll('.region-map__marker'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeRegion = null;

  map.classList.add('is-interactive');
  regions.forEach(region => {
    region.setAttribute('aria-expanded', 'false');
    region.setAttribute('aria-controls', popup.id);
    region.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (region === activeRegion) {
        closePopup();
      } else {
        openPopup(region);
      }
    });
  });

  popup.querySelector('.region-popup__close').addEventListener('click', closePopup);
  map.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeRegion) closePopup();
  });
  new ResizeObserver(positionPopup).observe(map);

  // Shared links such as contact.html#branch-volta open that office, once the
  // page has its final layout to scroll within.
  const linkedRegion = regions.find(r => r.getAttribute('href') === window.location.hash);
  if (linkedRegion) window.addEventListener('load', () => openPopup(linkedRegion), { once: true });

  function setActive(region) {
    activeRegion = region;
    regions.forEach(r => r.setAttribute('aria-expanded', String(r === region)));
    markers.forEach(m => m.classList.toggle('is-active', !!region && m.dataset.region === region.dataset.region));
  }

  function openPopup(region) {
    const office = document.getElementById(`branch-${region.dataset.region}`);
    if (!office) return;

    popupBody.replaceChildren(...Array.from(office.children, child => child.cloneNode(true)));
    popup.setAttribute('aria-label', office.querySelector('h3').textContent.trim());
    lift.setAttribute('d', region.querySelector('path').getAttribute('d'));

    // Hide, reflow, then show so the animations replay when switching regions.
    map.classList.remove('is-open');
    popup.hidden = true;
    void map.offsetWidth;
    setActive(region);
    map.classList.add('is-open');
    popup.hidden = false;

    positionPopup();
    popup.focus({ preventScroll: true });
    // Scroll the wrapper: the popup itself is still scaled down mid-animation.
    popup.parentElement.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function closePopup() {
    const region = activeRegion;
    setActive(null);
    map.classList.remove('is-open');
    popup.hidden = true;
    if (region) region.focus({ preventScroll: true });
  }

  // Side by side, line the popup up with the region's pin and join them.
  function positionPopup() {
    if (!activeRegion) return;
    const pin = map.querySelector('.region-map__marker.is-active .region-map__pin').getBoundingClientRect();
    const box = map.getBoundingClientRect();
    const pinX = pin.left + pin.width / 2 - box.left;
    const pinY = pin.top + pin.height / 2 - box.top;
    const top = Math.max(0, Math.min(pinY - popup.offsetHeight / 2, box.height - popup.offsetHeight));
    const joinY = Math.max(top + 24, Math.min(pinY, top + popup.offsetHeight - 24));

    popup.style.setProperty('--popup-top', `${top}px`);
    popup.style.setProperty('--popup-origin', `${joinY - top}px`);
    leader.setAttribute('d', `M${pinX} ${pinY}L${popup.parentElement.offsetLeft} ${joinY}`);
  }
}

// 2. Member Inquiry Form Submission & Validation
function initContactInquiryForm() {
  const form = document.getElementById('memberInquiryForm');
  const successBox = document.getElementById('inquirySuccessBox');
  const ticketIdSpan = document.getElementById('generatedTicketId');
  const resetFormBtn = document.getElementById('inquiryResetBtn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = (document.getElementById('inquiryName') || {}).value || 'Member';
    const ssnit = (document.getElementById('inquirySsnit') || {}).value || 'N/A';
    const email = (document.getElementById('inquiryEmail') || {}).value || '';
    const category = (document.getElementById('inquiryCategory') || {}).value || 'General Inquiry';

    // Generate statutory reference ticket ID: HPT-2026-XXXXX
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const ticketId = `HPT-2026-${randomNum}`;

    if (ticketIdSpan) {
      ticketIdSpan.textContent = ticketId;
    }

    // Show success view
    form.style.display = 'none';
    if (successBox) {
      successBox.style.display = 'block';
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (typeof window.showToast === 'function') {
      window.showToast(`Inquiry received! Reference Ticket: ${ticketId}`, 'task_alt');
    }
  });

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'flex';
      if (successBox) {
        successBox.style.display = 'none';
      }
    });
  }
}

// 3. FAQ Accordion Handler (shared on About & Contact)
function initFaqAccordions() {
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isAlreadyActive = item.classList.contains('active');

      // Close all siblings in the same accordion container
      const parentContainer = item.closest('.accordion-list');
      if (parentContainer) {
        parentContainer.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
      }

      if (!isAlreadyActive) {
        item.classList.add('active');
      }
    });
  });
}

window.initFaqAccordions = initFaqAccordions;
