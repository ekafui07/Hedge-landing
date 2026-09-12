/**
 * HEDGE PENSIONS TRUST - CONTACT & REGIONAL DIRECTORY LOGIC
 * Branch Search Filter, Inquiry Form Submission & FAQ Accordion
 */

document.addEventListener('DOMContentLoaded', () => {
  initBranchDirectory();
  initContactInquiryForm();
  initFaqAccordions();
});

// 1. Regional Branch Directory Search Filter
function initBranchDirectory() {
  const branchSearchInput = document.getElementById('branchSearchInput');
  const branchCards = document.querySelectorAll('.branch-directory-card');
  const noBranchesNotice = document.getElementById('noBranchesNotice');
  const regionFilterBtns = document.querySelectorAll('.region-filter-btn');

  let activeRegion = 'all';

  function filterBranches() {
    const query = (branchSearchInput ? branchSearchInput.value : '').toLowerCase().trim();
    let count = 0;

    branchCards.forEach(card => {
      const region = card.getAttribute('data-region') || '';
      const text = card.innerText.toLowerCase();
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();

      const matchesRegion = (activeRegion === 'all' || region === activeRegion);
      const matchesSearch = (!query || text.includes(query) || keywords.includes(query));

      if (matchesRegion && matchesSearch) {
        card.style.display = 'flex';
        count++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noBranchesNotice) {
      if (count === 0) {
        noBranchesNotice.style.display = 'block';
      } else {
        noBranchesNotice.style.display = 'none';
      }
    }
  }

  if (branchSearchInput) {
    branchSearchInput.addEventListener('input', filterBranches);
  }

  regionFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      regionFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeRegion = btn.getAttribute('data-region') || 'all';
      filterBranches();
    });
  });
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
