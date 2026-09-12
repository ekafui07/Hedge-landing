/**
 * HEDGE PENSIONS TRUST - DOWNLOAD CENTER LOGIC
 * Dynamic Search, Category Filters, Form Preview Modal & Download Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  initDownloadCenter();
});

function initDownloadCenter() {
  const searchInput = document.getElementById('formSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterPills = document.querySelectorAll('.category-filter-btn');
  const formCards = document.querySelectorAll('.form-card');
  const noResultsNotice = document.getElementById('noResultsNotice');
  const previewModal = document.getElementById('formPreviewModal');
  const closePreviewBtn = document.getElementById('closePreviewModal');

  let currentCategory = 'all';

  function filterDocuments() {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

    if (clearSearchBtn) {
      if (query.length > 0) {
        clearSearchBtn.classList.add('visible');
      } else {
        clearSearchBtn.classList.remove('visible');
      }
    }

    let visibleCount = 0;

    formCards.forEach(card => {
      const cardCat = card.getAttribute('data-category') || 'all';
      const title = (card.querySelector('.form-title') || {}).innerText || '';
      const desc = (card.querySelector('.form-desc') || {}).innerText || '';
      const keywords = card.getAttribute('data-keywords') || '';

      const fullText = (title + ' ' + desc + ' ' + keywords).toLowerCase();

      const matchesCat = (currentCategory === 'all' || cardCat === currentCategory);
      const matchesQuery = (!query || fullText.includes(query));

      if (matchesCat && matchesQuery) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResultsNotice) {
      if (visibleCount === 0) {
        noResultsNotice.style.display = 'block';
      } else {
        noResultsNotice.style.display = 'none';
      }
    }
  }

  // Category Filter Pill Click
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-category') || 'all';
      filterDocuments();
    });
  });

  // Search Input Event
  if (searchInput) {
    searchInput.addEventListener('input', filterDocuments);
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterDocuments();
      searchInput.focus();
    });
  }

  // Preview Modal Triggers
  const previewBtns = document.querySelectorAll('.js-preview-form');
  previewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.form-card');
      if (!card || !previewModal) return;

      const title = card.querySelector('.form-title').innerText;
      const desc = card.querySelector('.form-desc').innerText;
      const meta = card.querySelector('.form-meta').innerText;
      const reqs = card.getAttribute('data-requirements') || 'Valid National ID Card (Ghana Card), Official Pay Slip, and Employment/Retirement Letter.';
      const formCode = card.getAttribute('data-code') || 'HPT-FORM-001';

      document.getElementById('previewModalTitle').innerText = title;
      document.getElementById('previewModalCode').innerText = formCode;
      document.getElementById('previewModalDesc').innerText = desc;
      document.getElementById('previewModalMeta').innerText = meta;
      document.getElementById('previewModalReqs').innerText = reqs;

      // Wire modal download button
      const modalDlBtn = document.getElementById('previewModalDownloadBtn');
      if (modalDlBtn) {
        modalDlBtn.onclick = () => {
          triggerFormDownload(title, formCode);
        };
      }

      window.openModal(previewModal);
    });
  });

  if (closePreviewBtn) {
    closePreviewBtn.addEventListener('click', () => {
      window.closeModal(previewModal);
    });
  }

  // Direct Download Button Triggers
  const downloadBtns = document.querySelectorAll('.js-download-form');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.form-card');
      const title = card ? card.querySelector('.form-title').innerText : 'HPT Official Document';
      const code = card ? card.getAttribute('data-code') : 'HPT-FORM-001';
      triggerFormDownload(title, code);
    });
  });
}

// Download generator with instant feedback
function triggerFormDownload(formTitle, formCode) {
  // Generate downloadable text representation of the official form
  const safeFilename = (formTitle.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf');
  
  // Create a structured summary text blob formatted as official notice
  const fileContent = `================================================================================
HEDGE PENSIONS TRUST (GHANA)
OFFICIAL STATUTORY DOCUMENT / MEMBER FORM
Licensed Corporate Trustee | Act 766 Statutory Scheme Administration
================================================================================

FORM TITLE: ${formTitle}
FORM CODE:  ${formCode}
DATE ISSUED: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
STATUS:     CURRENT & STATUTORILY VALIDATED

SUBMISSION GUIDELINES:
1. Complete all sections of this form in BLOCK LETTERS using blue or black ink.
2. Attach a certified copy of your valid Ghana Card (National Identification).
3. Attach certified copies of your last three (3) months' pay slips.
4. For claims: Attach formal retirement notice / employer clearance letter.
5. Submit directly to any of Hedge Pensions Trust's 10 Regional Secretariats or upload via the Member Portal (https://member.hedgepensions.com.gh).

HEADQUARTERS CONTACT:
CLOGSAG Building, Ministries Enclave, Accra, Ghana
Telephone: +233 302 666 581 / +233 20 201 9888
Email: info@hedgepensions.com.gh | Website: https://hedgepensions.com.gh
================================================================================
`;

  const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
  const downloadUrl = URL.createObjectURL(blob);
  const tempLink = document.createElement('a');
  tempLink.href = downloadUrl;
  tempLink.download = safeFilename;
  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);
  URL.revokeObjectURL(downloadUrl);

  if (typeof window.showToast === 'function') {
    window.showToast(`Downloaded: ${formTitle}`, 'file_download_done');
  }
}

window.triggerFormDownload = triggerFormDownload;
