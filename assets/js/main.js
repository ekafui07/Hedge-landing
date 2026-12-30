/**
 * HEDGE PENSIONS TRUST - CORE CLIENT LOGIC
 * Navigation, Drawer, Active State, Portal Modals, Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBackToTop();
  initPortalModal();
  initAnimatedCounters();
  initCopyrightYear();
});

// 1. Navigation & Mobile Drawer
function initNavigation() {
  const header = document.querySelector('.header-wrapper');
  const mobileToggle = document.getElementById('mobileToggleBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  let previousBodyOverflow = '';

  // Sticky header shadow
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    }
  }, { passive: true });

  // Mobile Drawer Toggle
  function openDrawer() {
    if (!mobileDrawer || !drawerOverlay || mobileDrawer.classList.contains('open')) return;

    previousBodyOverflow = document.body.style.overflow;
    mobileDrawer.removeAttribute('inert');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerOverlay.setAttribute('aria-hidden', 'false');
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const initialFocusTarget = closeDrawerBtn || mobileDrawer.querySelector('a[href]');
    if (initialFocusTarget) {
      const focusAfterOpening = event => {
        if (event.target !== mobileDrawer || event.propertyName !== 'transform') return;
        mobileDrawer.removeEventListener('transitionend', focusAfterOpening);
        if (mobileDrawer.classList.contains('open')) initialFocusTarget.focus();
      };
      mobileDrawer.addEventListener('transitionend', focusAfterOpening);
    }
  }

  function closeDrawer(restoreFocus = true) {
    if (!mobileDrawer || !drawerOverlay || !mobileDrawer.classList.contains('open')) return;

    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawer.setAttribute('inert', '');
    drawerOverlay.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = previousBodyOverflow;
    if (restoreFocus) mobileToggle.focus();
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }
  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', closeDrawer);
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
  }

  // Auto-close drawer when any link within it is clicked (supports smooth anchor scrolling)
  const drawerLinks = document.querySelectorAll('.drawer-nav-link, .drawer-sublink');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Keep keyboard focus inside the open drawer and support Escape.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
      return;
    }

    if (e.key === 'Tab' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      const focusable = mobileDrawer.querySelectorAll('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll('.nav-dropdown-wrapper').forEach(wrapper => {
    const toggle = wrapper.querySelector('.nav-link-dropdown');
    const submenu = wrapper.querySelector('.nav-dropdown-menu');
    if (!toggle || !submenu) return;

    const setExpanded = expanded => {
      toggle.setAttribute('aria-expanded', String(expanded));
      wrapper.classList.toggle('dropdown-open', expanded);
    };
    wrapper.addEventListener('mouseenter', () => setExpanded(true));
    wrapper.addEventListener('mouseleave', () => {
      if (!wrapper.contains(document.activeElement)) setExpanded(false);
    });
    wrapper.addEventListener('focusin', () => setExpanded(true));
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) setExpanded(false);
    });
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' && event.target === toggle) {
        event.preventDefault();
        setExpanded(true);
        submenu.querySelector('a[href]')?.focus();
      } else if (event.key === 'Escape') {
        toggle.focus();
        setExpanded(false);
      }
    });
  });

  // Highlight Active Link based on pathname
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .drawer-nav-link, .btn-portal');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkPath = href.split('/').pop();
      if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    }
  });
}

// 2. Back to Top Smooth Scroll
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 3. Portal Modal Controller
function initPortalModal() {
  const portalTriggers = document.querySelectorAll('.js-open-portal-modal');
  const portalModal = document.getElementById('portalModal');
  const closeModalBtn = document.getElementById('closePortalModal');

  portalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(portalModal, btn);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      closeModal(portalModal);
    });
  }

  if (portalModal) {
    portalModal.addEventListener('click', (e) => {
      if (e.target === portalModal) {
        closeModal(portalModal);
      }
    });
  }
}

function openModal(modal, trigger) {
  if (modal) {
    openModal.previousTrigger = trigger || document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      const closeButton = modal.querySelector('.modal-close-btn');
      (closeButton || modal.querySelector('.modal-dialog') || modal).focus();
    });
  }
}

function closeModal(modal) {
  const activeModal = modal || document.querySelector('.modal-overlay.open');
  if (activeModal) {
    activeModal.classList.remove('open');
    activeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (openModal.previousTrigger && document.contains(openModal.previousTrigger)) {
      openModal.previousTrigger.focus();
    }
    openModal.previousTrigger = null;
  }
}

// 4. Global Toast Notification System
function showToast(message, icon = 'verified') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast-container';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span class="material-symbols-outlined" style="color: #F59E0B; font-size: 24px;">${icon}</span>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  if (window.toastTimeout) {
    clearTimeout(window.toastTimeout);
  }

  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// 5. Scroll-Triggered Animated Metric Counters
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.js-counter');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target.toLocaleString('en-US') + suffix;
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1600;
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out expo curve for ultra smooth finish
          const easeOut = 1 - Math.pow(2, -10 * progress);
          const currentVal = Math.floor(easeOut * target);

          el.textContent = currentVal.toLocaleString('en-US') + (progress >= 1 ? suffix : '');

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            el.textContent = target.toLocaleString('en-US') + suffix;
          }
        }

        requestAnimationFrame(updateCount);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.25 });

  counters.forEach(c => observer.observe(c));
}

// 6. Keep the footer copyright year current
function initCopyrightYear() {
  document.querySelectorAll('[data-current-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
  });
}

// Export functions to window for other scripts
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.initAnimatedCounters = initAnimatedCounters;
