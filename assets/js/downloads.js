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

// Download official statutory PDF with instant feedback
function triggerFormDownload(formTitle, formCode) {
  let fileUrl = './assets/docs/Tier_2_Enrollment_Form.pdf';
  let filename = 'Tier_2_Enrollment_Form.pdf';

  const key = ((formTitle || '') + ' ' + (formCode || '')).toLowerCase();
  if (key.includes('tier 3') || key.includes('e3') || key.includes('provident')) {
    fileUrl = './assets/docs/Tier_3_Enrollment_Form.pdf';
    filename = 'Tier_3_Enrollment_Form.pdf';
  } else if (key.includes('survivor') || key.includes('sc2') || key.includes('estate') || key.includes('probate')) {
    fileUrl = './assets/docs/Survivors_Claim_Form.pdf';
    filename = 'Survivors_Claim_Form.pdf';
  } else if (key.includes('claim') || key.includes('c1') || key.includes('discharge')) {
    fileUrl = './assets/docs/Tier_2_Claim_Form.pdf';
    filename = 'Tier_2_Claim_Form.pdf';
  } else if (key.includes('update') || key.includes('mu4') || key.includes('record') || key.includes('bio')) {
    fileUrl = './assets/docs/Member_Update_Form.pdf';
    filename = 'Member_Update_Form.pdf';
  } else if (key.includes('pempamsie') || key.includes('housing') || key.includes('phs')) {
    fileUrl = './assets/docs/PEMPAMSIE_HOUSING_SCHEME_APPLICATION_FORM.pdf';
    filename = 'PEMPAMSIE_HOUSING_SCHEME_APPLICATION_FORM.pdf';
  } else if (key.includes('guide') || key.includes('manual') || key.includes('portal')) {
    fileUrl = './assets/docs/Online_Portal_Guide.pdf';
    filename = 'Online_Portal_Guide.pdf';
  } else if (key.includes('tier 2') || key.includes('e2')) {
    fileUrl = './assets/docs/Tier_2_Enrollment_Form.pdf';
    filename = 'Tier_2_Enrollment_Form.pdf';
  }

  const tempLink = document.createElement('a');
  tempLink.href = fileUrl;
  tempLink.download = filename;
  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);

  if (typeof window.triggerDownload === 'function') {
    window.triggerDownload(filename);
  } else if (typeof window.showToast === 'function') {
    window.showToast(`Downloading: ${formTitle || filename}`, 'file_download_done');
  }
}

window.triggerFormDownload = triggerFormDownload;

