(() => {
  const HOME_EXPERIENCE_CONFIG = {
    employers: [
      {
        name: 'Accra Metropolitan Assembly',
        file: './assets/employers/accra-metropolitan-assembly.webp',
        link: 'https://ama.gov.gh/'
      },
      {
        name: 'Ayawaso West Municipal Assembly',
        file: './assets/employers/ayawaso-west-municipal-assembly.webp',
        link: 'https://aywma.gov.gh/'
      },
      {
        name: "Controller and Accountant-General's Department",
        file: './assets/employers/controller-accountant-general.webp',
        link: 'https://cagd.gov.gh/'
      },
      {
        name: 'Ga East Municipal Assembly',
        file: './assets/employers/ga-east-municipal-assembly.webp',
        link: 'https://www.gema.gov.gh/'
      },
      {
        name: 'Ga North Municipal Assembly',
        file: './assets/employers/ga-north-municipal-assembly.webp',
        link: 'https://gnma.gov.gh/'
      },
      {
        name: 'Ga South Municipal Assembly',
        file: './assets/employers/ga-south-municipal-assembly.webp',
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

  function initHomeCarousel() {
    const carousel = document.querySelector('[data-home-carousel]');
    if (!carousel) return;

    const slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
    const indicators = Array.from(carousel.querySelectorAll('[data-carousel-indicator]'));
    const previousButton = carousel.querySelector('[data-carousel-previous]');
    const nextButton = carousel.querySelector('[data-carousel-next]');
    const rotationButton = carousel.querySelector('[data-carousel-rotation]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (slides.length < 2 || indicators.length !== slides.length || !previousButton || !nextButton || !rotationButton) {
      return;
    }

    let activeIndex = 0;
    let rotationPaused = reducedMotion;
    let pointerInside = false;
    let focusInside = false;
    const rotationIcon = rotationButton.querySelector('.material-symbols-outlined');

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });
      indicators.forEach((indicator, indicatorIndex) => {
        const isActive = indicatorIndex === activeIndex;
        indicator.classList.toggle('is-active', isActive);
        if (isActive) {
          indicator.setAttribute('aria-current', 'true');
        } else {
          indicator.removeAttribute('aria-current');
        }
      });
    }

    function updateRotationControl() {
      const label = rotationPaused ? 'Play slideshow' : 'Pause slideshow';
      rotationButton.setAttribute('aria-label', label);
      rotationButton.title = label;
      if (rotationIcon) rotationIcon.textContent = rotationPaused ? 'play_arrow' : 'pause';
    }

    previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
    nextButton.addEventListener('click', () => showSlide(activeIndex + 1));
    indicators.forEach(indicator => {
      indicator.addEventListener('click', () => {
        showSlide(Number(indicator.dataset.carouselIndicator));
      });
    });
    rotationButton.addEventListener('click', () => {
      rotationPaused = !rotationPaused;
      if (!rotationPaused) {
        pointerInside = false;
        focusInside = false;
      }
      updateRotationControl();
    });
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeIndex + 1);
      }
    });
    carousel.addEventListener('pointerenter', () => { pointerInside = true; });
    carousel.addEventListener('pointerleave', () => { pointerInside = false; });
    carousel.addEventListener('focusin', () => { focusInside = true; });
    carousel.addEventListener('focusout', event => {
      if (!carousel.contains(event.relatedTarget)) focusInside = false;
    });

    window.setInterval(() => {
      if (!rotationPaused && !pointerInside && !focusInside && document.visibilityState === 'visible') {
        showSlide(activeIndex + 1);
      }
    }, 6500);
    updateRotationControl();
  }

  function initPensionJourneyBuilder() {
    const builder = document.querySelector('.pension-journey-builder');
    if (!builder) return;

    const journeys = {
      member: {
        eyebrow: 'For members',
        title: 'Build confidence in your pension',
        intro: 'Explore your options, find the right forms, and stay connected with your pension.',
        steps: [
          { label: 'Explore pension schemes', href: './schemes.html' },
          { label: 'Find member forms', href: './downloads.html' },
          { label: 'Visit the member portal', href: './portal.html' }
        ]
      },
      employer: {
        eyebrow: 'For employers',
        title: 'Support your team with pension services',
        intro: 'Learn about workplace pension options and find the employer resources you need.',
        steps: [
          { label: 'Explore corporate pensions', href: './schemes.html#corporate-pensions' },
          { label: 'Open the employer portal', href: './portal.html' },
          { label: 'Contact our team', href: './contact.html' }
        ]
      },
      retirement: {
        eyebrow: 'Preparing for retirement',
        title: 'Get ready for your next chapter',
        intro: 'Understand the retirement process, prepare your paperwork, and find member support.',
        steps: [
          { label: 'Explore retirement planning', href: './schemes.html#retirement-planning' },
          { label: 'Browse claim forms', href: './downloads.html' },
          { label: 'Access member services', href: './portal.html' }
        ]
      }
    };

    const options = Array.from(builder.querySelectorAll('[data-journey-option]'));
    const eyebrow = builder.querySelector('[data-journey-eyebrow]');
    const title = builder.querySelector('[data-journey-title]');
    const intro = builder.querySelector('[data-journey-intro]');
    const steps = builder.querySelector('[data-journey-steps]');

    if (!options.length || !eyebrow || !title || !intro || !steps) return;

    function selectJourney(option) {
      const journey = journeys[option.dataset.journeyOption];
      if (!journey) return;

      options.forEach(item => {
        const isSelected = item === option;
        item.classList.toggle('is-active', isSelected);
        item.setAttribute('aria-pressed', String(isSelected));
      });

      eyebrow.textContent = journey.eyebrow;
      title.textContent = journey.title;
      intro.textContent = journey.intro;
      steps.replaceChildren(...journey.steps.map((step, index) => {
        const item = document.createElement('li');
        const number = document.createElement('span');
        number.textContent = String(index + 1);
        const link = document.createElement('a');
        link.href = step.href;
        link.textContent = step.label;
        item.append(number, link);
        return item;
      }));
    }

    options.forEach(option => {
      option.addEventListener('click', () => selectJourney(option));
    });
  }

  function initHomeExperience() {
    const employerSection = document.querySelector('.employer-trust-section');
    if (employerSection) {
      const hasEmployers = HOME_EXPERIENCE_CONFIG.employers.length > 0;
      employerSection.hidden = !hasEmployers;
      if (hasEmployers) renderEmployerMarquee();
    }

    initHomeCarousel();
    initPensionJourneyBuilder();
    observeHomepageMotion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeExperience, { once: true });
  } else {
    initHomeExperience();
  }
})();
