/**
 * HEDGE PENSIONS TRUST - CORE CLIENT LOGIC
 * Navigation, Drawer, Active State, Portal Modals, Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBackToTop();
  initPortalModal();
  initAnimatedCounters();
  initCareerStageTabs();
});

// 1. Navigation & Mobile Drawer
function initNavigation() {
  const header = document.querySelector('.header-wrapper');
  const mobileToggle = document.getElementById('mobileToggleBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  // Sticky header shadow
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    }
  });

  // Mobile Drawer Toggle
  function openDrawer() {
    if (mobileDrawer && drawerOverlay) {
      mobileDrawer.classList.add('open');
      drawerOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (mobileDrawer && drawerOverlay) {
      mobileDrawer.classList.remove('open');
      drawerOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openDrawer);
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

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
  });

  // Highlight Active Link based on pathname
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .drawer-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkPath = href.split('/').pop();
      if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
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
  });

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
      openModal(portalModal);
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

function openModal(modal) {
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modal) {
  const activeModal = modal || document.querySelector('.modal-overlay.open');
  if (activeModal) {
    activeModal.classList.remove('open');
    document.body.style.overflow = '';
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

// 6. Interactive Career-Stage Navigator Tabs
function initCareerStageTabs() {
  const tabs = document.querySelectorAll('.career-tab-btn');
  const panels = document.querySelectorAll('.stage-panel');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const stage = tab.getAttribute('data-stage');
      if (!stage) return;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        if (panel.id === `stage-panel-${stage}`) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      });
    });
  });
}

// Export functions to window for other scripts
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.initAnimatedCounters = initAnimatedCounters;
window.initCareerStageTabs = initCareerStageTabs;
