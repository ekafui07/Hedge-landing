(() => {
  const HOME_EXPERIENCE_CONFIG = {
    employers: [
      {
        name: 'Accra Metropolitan Assembly',
        file: './assets/employers/accra-metropolitan-assembly.png',
        link: 'https://ama.gov.gh/'
      },
      {
        name: 'Ayawaso West Municipal Assembly',
        file: './assets/employers/ayawaso-west-municipal-assembly.png',
        link: 'https://aywma.gov.gh/'
      },
      {
        name: "Controller and Accountant-General's Department",
        file: './assets/employers/controller-accountant-general.png',
        link: 'https://cagd.gov.gh/'
      },
      {
        name: 'Ga East Municipal Assembly',
        file: './assets/employers/ga-east-municipal-assembly.png',
        link: 'https://www.gema.gov.gh/'
      },
      {
        name: 'Ga North Municipal Assembly',
        file: './assets/employers/ga-north-municipal-assembly.png',
        link: 'https://gnma.gov.gh/'
      },
      {
        name: 'Ga South Municipal Assembly',
        file: './assets/employers/ga-south-municipal-assembly.png',
        link: 'https://gsma.gov.gh/'
      }
    ]
  };

  function createLogoItem(employer, duplicate) {
    const item = document.createElement(employer.link ? 'a' : 'div');
    item.className = 'employer-logo-card';

    if (employer.link) {
      item.href = employer.link;
      item.target = '_blank';
      item.rel = 'noopener noreferrer';
      if (duplicate) item.tabIndex = -1;
    }

    const image = document.createElement('img');
    image.src = employer.file;
    image.alt = duplicate ? '' : `${employer.name} logo`;
    image.width = 220;
    image.height = 84;
    image.loading = 'lazy';
    image.decoding = 'async';
    item.appendChild(image);

    const label = document.createElement('span');
    label.textContent = employer.name;
    item.appendChild(label);

    return item;
  }

  function renderEmployerMarquee() {
    const track = document.querySelector('[data-employer-track]');
    if (!track) return;

    [false, true].forEach(duplicate => {
      const set = document.createElement('div');
      set.className = 'employer-marquee-set';
      set.setAttribute('role', 'list');

      if (duplicate) {
        set.setAttribute('aria-hidden', 'true');
        set.inert = true;
      }

      HOME_EXPERIENCE_CONFIG.employers.forEach(employer => {
        const item = createLogoItem(employer, duplicate);
        item.setAttribute('role', 'listitem');
        set.appendChild(item);
      });

      track.appendChild(set);
    });

  }

  function observeHomepageMotion() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = document.querySelectorAll('[data-scroll-reveal]');

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(item => item.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('home-motion-ready');
    revealItems.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index * 70, 280)}ms`);
    });

    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach(entry => {
        const element = entry.target;

        if (element.hasAttribute('data-scroll-reveal') && entry.isIntersecting) {
          element.classList.add('is-visible');
          activeObserver.unobserve(element);
          return;
        }

        if (element.matches('[data-motion-scene], .employer-marquee')) {
          element.classList.toggle('is-in-view', entry.isIntersecting);
        }
      });
    }, { threshold: 0.18 });

    document.querySelectorAll('[data-scroll-reveal], [data-motion-scene], .employer-marquee')
      .forEach(element => observer.observe(element));
  }

  function initHomeExperience() {
    const employerSection = document.querySelector('.employer-trust-section');
    if (employerSection) {
      const hasEmployers = HOME_EXPERIENCE_CONFIG.employers.length > 0;
      employerSection.hidden = !hasEmployers;
      if (hasEmployers) renderEmployerMarquee();
    }

    observeHomepageMotion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeExperience, { once: true });
  } else {
    initHomeExperience();
  }
})();
