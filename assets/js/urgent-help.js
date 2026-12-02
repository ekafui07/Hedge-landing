document.addEventListener('DOMContentLoaded', initUrgentHelp);

function initUrgentHelp() {
  const config = window.URGENT_HELP_CONFIG;
  if (!config) {
    console.error('Urgent Help configuration is missing.');
    return;
  }

  const widget = document.createElement('div');
  widget.className = 'urgent-help-widget';
  widget.innerHTML = `
    <button class="urgent-help-trigger" type="button" aria-label="Need urgent help? WhatsApp us"
      aria-describedby="urgentHelpTriggerStatus" aria-haspopup="dialog" aria-expanded="false">
      <span class="material-symbols-outlined urgent-help-agent" aria-hidden="true">support_agent</span>
      <span class="urgent-help-trigger-copy">
        <span class="urgent-help-trigger-label">Need urgent help? WhatsApp us</span>
        <span id="urgentHelpTriggerStatus" class="urgent-help-trigger-status" data-urgent-help-status
          aria-live="polite"></span>
      </span>
    </button>
    <div class="urgent-help-overlay" hidden>
      <section class="urgent-help-panel" role="dialog" aria-modal="true" aria-labelledby="urgentHelpTitle" tabindex="-1">
        <div class="urgent-help-panel-heading">
          <div>
            <h2 id="urgentHelpTitle">What's this about?</h2>
            <p class="urgent-help-panel-status" data-urgent-help-status></p>
          </div>
          <button class="urgent-help-close" type="button" aria-label="Close urgent help topic picker">×</button>
        </div>
        <div class="urgent-help-topics" aria-label="Choose a support topic"></div>
        <p class="urgent-help-safety">Please don't share your PIN, password or full ID number in chat.</p>
      </section>
    </div>
  `;
  document.body.appendChild(widget);

  const trigger = widget.querySelector('.urgent-help-trigger');
  const overlay = widget.querySelector('.urgent-help-overlay');
  const panel = widget.querySelector('.urgent-help-panel');
  const closeButton = widget.querySelector('.urgent-help-close');
  const topicList = widget.querySelector('.urgent-help-topics');
  const statusElements = widget.querySelectorAll('[data-urgent-help-status]');
  let previousFocus = null;
  let previousBodyOverflow = '';

  config.TOPICS.forEach(topic => {
    const link = document.createElement('a');
    link.className = 'urgent-help-topic';
    link.href = `https://wa.me/${config.WHATSAPP_NUMBER}?text=${encodeURIComponent(topic.message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = topic.label;
    link.addEventListener('click', () => {
      const online = isOnline();
      trackUrgentHelpClick({
        pagePath: window.location.pathname,
        topic: topic.label,
        state: online ? 'online' : 'offline',
        timestamp: new Date().toISOString()
      });
      closePanel();
    });
    topicList.appendChild(link);
  });

  function isOnline() {
    return isWithinOfficeHours(new Date(), config.OFFICE_HOURS, config.TIMEZONE);
  }

  function updateStatus() {
    const online = isOnline();
    const status = online
      ? `Chat now · ${config.RESPONSE_TIME_TEXT}`
      : `Leave a message, we'll reply ${config.OFFLINE_REPLY_TIME}`;
    statusElements.forEach(element => {
      element.textContent = status;
    });
  }

  function openPanel() {
    previousFocus = document.activeElement;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    overlay.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    updateStatus();
    closeButton.focus();
  }

  function closePanel() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = previousBodyOverflow;
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
  }

  trigger.addEventListener('click', openPanel);
  closeButton.addEventListener('click', closePanel);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) closePanel();
  });

  document.addEventListener('keydown', event => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') {
      closePanel();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = panel.querySelectorAll('a[href], button:not([disabled])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.querySelectorAll('[data-urgent-help-contact-whatsapp]').forEach(contactLink => {
    contactLink.href = `https://wa.me/${config.WHATSAPP_NUMBER}`;
    contactLink.textContent = config.WHATSAPP_DISPLAY_NUMBER;
  });
  document.querySelectorAll('[data-urgent-help-contact-number]').forEach(element => {
    element.textContent = config.WHATSAPP_DISPLAY_NUMBER;
  });
  const contactSearch = document.querySelector('[data-urgent-help-contact-search]');
  if (contactSearch) {
    contactSearch.dataset.search += ` ${config.WHATSAPP_NUMBER}`;
  }
  document.querySelectorAll('[data-urgent-help-response-time]').forEach(element => {
    element.textContent = config.RESPONSE_TIME_TEXT;
  });
  document.querySelectorAll('[data-urgent-help-office-hours]').forEach(element => {
    element.textContent = config.OFFICE_HOURS.label;
  });

  updateStatus();
  window.setInterval(updateStatus, 60000);
}

function trackUrgentHelpClick(eventData) {
  // Plug a provider such as GA or GTM in here when analytics is configured.
  console.info('[Urgent Help tracking]', eventData);
}
