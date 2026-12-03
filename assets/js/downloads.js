/**
 * HEDGE PENSIONS TRUST - DOCUMENT DOWNLOAD CENTER
 * Duplicate files and identical tier-labelled scans are intentionally listed once.
 */

const documents = [
  {
    id: 'client-complaint',
    title: 'Client Complaint Reporting Form',
    file: 'client complaint reporting form_0001.pdf',
    category: 'general',
    size: '0.42 MB',
    icon: 'report',
    keywords: 'client complaint feedback reporting',
    description: 'Report a complaint about a Hedge Pensions Trust service.',
    requirements: []
  },
  {
    id: 'member-update-scheme',
    title: 'Member Update Form (Tier 2 & Pempamsie Tier 3)',
    file: 'member update form tier 2_0001.pdf',
    category: 'general',
    size: '0.33 MB',
    icon: 'manage_accounts',
    keywords: 'member update form tier 2 tier 3 pempamsie beneficiary',
    description: 'One form covers Tier 2 and Pempamsie Tier 3; the duplicate scan for the other scheme is excluded.',
    requirements: ['Passport-sized photograph.']
  },
  {
    id: 'member-porting',
    title: 'Member Porting Form (Tier 2 & Tier 3)',
    file: 'tier 2 member porting form_0001.pdf',
    category: 'general',
    size: '0.41 MB',
    icon: 'swap_horiz',
    keywords: 'member porting transfer tier 2 tier 3 previous trustee',
    description: 'Request a transfer of contributions from a previous trustee. One form covers both Tier 2 and Tier 3.',
    requirements: ['Recent passport-sized picture.', 'Copy of a valid National ID.', 'Statement from the previous trustee.']
  },
  {
    id: 'survivor-claim',
    title: 'Survivor Claim Form (Tier 2 & Tier 3)',
    file: 'survivors claim form tier 2_0001.pdf',
    category: 'general',
    size: '0.47 MB',
    icon: 'family_restroom',
    keywords: 'survivor deceased beneficiary estate claim tier 2 tier 3',
    description: 'Claim survivor benefits for either scheme. The scanned form includes both Tier 2 and Tier 3 options.',
    requirements: [
      'All claims: employer confirmation letter for the deceased, and a death certificate/burial permit or obituary.',
      'Claimant: recent passport-sized picture, valid ID (original and one copy), and bank-details evidence (cheque leaflet or bank statement).',
      'Non-beneficiary claimants: letters of administration, probate or will.'
    ]
  },
  {
    id: 'tier-2-enrollment',
    title: 'Tier 2 Enrollment Form',
    file: 'Tier_2_Enrollment  or application_Form.pdf',
    category: 'tier2',
    size: '3.50 MB',
    icon: 'how_to_reg',
    keywords: 'tier 2 enrollment application occupational pension',
    description: 'Enroll in the Hedge Master Trust Occupational Pension Scheme (Tier 2).',
    requirements: ['Passport photograph (the form has a photo box).', 'Complete all fields in capital letters.', 'Complete the enrollment officer / Head of Department verification section.']
  },
  {
    id: 'tier-2-claim',
    title: 'Tier 2 Retirement Claim Form',
    file: 'tier 2 retirement claim form.pdf',
    category: 'tier2',
    size: '0.41 MB',
    icon: 'payments',
    keywords: 'tier 2 retirement claim benefits withdrawal',
    description: 'Apply for retirement benefits from the Hedge Master Trust Occupational Pension Scheme.',
    requirements: [
      'Official retirement letter.',
      'Recent passport-sized picture.',
      'Evidence of bank details (copy of cheque leaflet or bank statement).',
      'Last payslip (original and one copy).',
      'Valid ID (original and one copy).'
    ]
  },
  {
    id: 'tier-3-enrollment',
    title: 'Tier 3 Enrollment / Application Form',
    file: 'TIER 3 APPLICATION FORM.pdf',
    category: 'tier3',
    size: '4.91 MB',
    icon: 'savings',
    keywords: 'tier 3 enrollment application provident fund pempamsie',
    description: 'Enroll in the Pempamsie Fund (Tier 3).',
    requirements: ['Passport photograph (the form has a photo box).', 'Government employees: attach the Mandate Form.', 'Complete the enrollment officer declaration and employer stamp sections.']
  },
  {
    id: 'tier-3-enrollment-short',
    title: 'Tier 3 Enrollment Form (Short Version)',
    file: 'Tier_3_Enrollment_Form_0001.pdf',
    category: 'tier3',
    size: '0.67 MB',
    icon: 'savings',
    keywords: 'tier 3 enrollment pempamsie fund cagd mandate',
    description: 'Alternate two-page Pempamsie Fund enrollment form.',
    requirements: ['Passport photograph (the form has a photo box).', 'CAGD applicants: provide the mandate number if applicable.']
  },
  {
    id: 'tier-3-retirement',
    title: 'Tier 3 Retirement Claim Form',
    file: 'retirement claim form tier 3_0001.pdf',
    category: 'tier3',
    size: '0.42 MB',
    icon: 'event_available',
    keywords: 'tier 3 retirement claim provident fund',
    description: 'Apply for retirement benefits from the Tier 3 scheme.',
    requirements: [
      'Official retirement letter.',
      'Recent passport-sized picture.',
      'Evidence of bank details (copy of cheque leaflet or bank statement).',
      'Valid ID (original and one copy).'
    ]
  },
  {
    id: 'clogsag-increment-deduction',
    title: 'CLOGSAG Fund Increment and Deduction Form',
    file: 'CLOGSAG INCREAMENT AND DEDUCTION FORM_0001.pdf',
    category: 'tier3',
    size: '0.48 MB',
    icon: 'tune',
    keywords: 'clogsag fund increment contribution deduction payslip',
    description: 'Request an increase to an individual monthly CLOGSAG Fund contribution or deduction.',
    requirements: ['Latest payslip.', 'Recent passport-sized picture.', 'Mandate Form and OTP.', 'Coloured copy of Ghana Card / ECOWAS ID.']
  },
  {
    id: 'clogsag-instant-loan',
    title: 'CLOGSAG Instant Loan Application',
    file: 'CLOGSAG INSTANT LOAN APPLICATION FORM_0001.pdf',
    category: 'tier3',
    size: '0.72 MB',
    icon: 'account_balance',
    keywords: 'clogsag instant loan application payslip mandate otp bank',
    description: 'Apply for an instant loan through CLOGSAG Fund.',
    requirements: ['Current payslip.', 'Passport picture.', 'Mandate Form and OTP.', 'Coloured copy of Ghana Card / ECOWAS ID.', 'Evidence of bank details.']
  },
  {
    id: 'clogsag-withdrawal-retirement',
    title: 'CLOGSAG Fund Withdrawal, Retirement or Stoppage',
    file: 'clogsag fund partial for withdrawal, retiremnet and stoppage_0001.pdf',
    category: 'tier3',
    size: '0.50 MB',
    icon: 'account_balance_wallet',
    keywords: 'clogsag fund partial withdrawal retirement stoppage',
    description: 'Request a partial withdrawal, retirement benefit or refund/stoppage from CLOGSAG Fund.',
    requirements: [
      'Partial withdrawal: current payslip and valid National ID.',
      'Retirement: current payslip, official retirement letter, valid National ID, bank-details evidence (cheque leaflet or bank statement), and passport picture.'
    ]
  },
  {
    id: 'clogsag-reinstatement',
    title: 'CLOGSAG Reinstatement Form',
    file: 'clogsag reinstatement form_0001.pdf',
    category: 'tier3',
    size: '0.18 MB',
    icon: 'restart_alt',
    keywords: 'clogsag reinstatement fund staff id',
    description: 'Request reinstatement to the CLOGSAG Fund.',
    requirements: ['Passport photograph (the form has a photo box).']
  },
  {
    id: 'pempamsie-housing-application',
    title: 'Pempamsie Housing Scheme Application (Version 6.0)',
    file: 'NEW PEMPAMSIE_HOUSING_SCHEME_APPLICATION_FORM_6.0.pdf',
    category: 'pempamsie',
    size: '0.72 MB',
    icon: 'home_work',
    keywords: 'pempamsie housing scheme mortgage application version 6',
    description: 'Apply for a Pempamsie housing mortgage using version 6.0; the older version contains the same form text and is not listed.',
    requirements: [
      'Complete all fields in block letters; incomplete forms will not be processed.',
      'Land title or indenture, coloured copy of the indenture and coloured site plan.',
      'Coloured copy of Ghana Card and most recent payslip.',
      'Two passport photographs.',
      'Mandate Form and OTP, plus evidence of bank details.',
      'Building permit or proof that the permit is being processed; the eligibility sheet says land documents must be originals and indentures must have stamp duty and barcode.',
      'Any other relevant documents requested for the application.'
    ]
  },
  {
    id: 'housing-checklist',
    title: 'Pempamsie Housing Scheme Checklist',
    file: 'housing scheme checklist.pdf',
    category: 'pempamsie',
    size: '0.31 MB',
    icon: 'fact_check',
    keywords: 'pempamsie housing checklist land title indenture affordability',
    description: 'Confidential Hedge Pensions Trust office checklist for reviewing housing scheme applications.',
    requirements: [
      'Land title, indenture, plot allocation, site plan and building permit.',
      'Current payslip, Mandate Form and OTP, and evidence of bank details.',
      'Two passport pictures and a coloured copy of Ghana Card.'
    ]
  },
  {
    id: 'eligibility-supporting-docs',
    title: 'Pempamsie Eligibility and Supporting Documents',
    file: 'ELIGIBILITY AND SUPPORTING DOC FILES_0001.pdf',
    category: 'pempamsie',
    size: '0.28 MB',
    icon: 'assignment',
    keywords: 'pempamsie eligibility supporting documents land building permit',
    description: 'Eligibility: CLOGSAG membership, contributions to Tier 2 and Pempamsie Tier 3, at least five years of CLOGSAG Fund contributions, and affordability.',
    requirements: [
      'Land title or indenture; building permit or receipt confirming the permit is being processed.',
      'Mandate Form and current payslip.',
      'Coloured Ghana Card / ECOWAS ID and two passport photographs.',
      'Evidence of bank details. Land documents must be originals; indentures need stamp duty and barcode.'
    ]
  },
  {
    id: 'pempamsie-increment',
    title: 'Pempamsie Fund Increment Form',
    file: 'increament form for tier 3 (pempamsie fund)_0001.pdf',
    category: 'pempamsie',
    size: '0.34 MB',
    icon: 'trending_up',
    keywords: 'pempamsie fund tier 3 increment contribution top up',
    description: 'Request a contribution top-up to the Pempamsie Fund. The PDF does not list separate supporting documents.',
    requirements: []
  }
];

document.addEventListener('DOMContentLoaded', () => {
  renderDocumentLibrary();
  initDownloadCenter();
});

function renderDocumentLibrary() {
  const grid = document.getElementById('documentsGrid');
  if (grid) {
    grid.innerHTML = documents.map((item) => {
      const requirements = item.requirements.length
        ? `<div class="bg-surface-container-low rounded-lg p-3.5 flex flex-col gap-2">
            <span class="font-label-caps text-label-caps uppercase text-text-secondary flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[14px] text-brand-gold-deep">inventory_2</span>
              PDF Checklist / Form Notes:
            </span>
            <ul class="font-body-sm text-body-sm text-text-secondary flex flex-col gap-1 pl-1">
              ${item.requirements.map((requirement) => `
                <li class="flex items-start gap-1.5">
                  <span class="material-symbols-outlined text-brand-gold-deep text-[14px]">check</span>
                  <span>${requirement}</span>
                </li>
              `).join('')}
            </ul>
          </div>`
        : '';

      return `
        <article class="form-card bg-surface-card rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          data-category="${item.category}" data-keywords="${item.keywords}">
          <div class="flex flex-col gap-4">
            <div class="flex items-start justify-between gap-3">
              <div class="w-12 h-12 rounded-lg bg-brand-gold-light flex items-center justify-center text-brand-gold-deep shrink-0 group-hover:scale-105 transition-transform">
                <span class="material-symbols-outlined text-[26px]">${item.icon}</span>
              </div>
              <span class="font-body-sm text-body-sm text-text-muted">PDF • ${item.size}</span>
            </div>
            <div>
              <h3 class="form-title font-headline-sm text-headline-sm text-text-primary group-hover:text-brand-gold-deep transition-colors">${item.title}</h3>
              <p class="form-desc font-body-md text-body-md text-text-secondary mt-2">${item.description}</p>
            </div>
            ${requirements}
          </div>
          <div class="pt-6 mt-4 flex items-center justify-between gap-3">
            <a id="download-${item.id}" class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-navy-midnight text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all shadow-sm group-hover:shadow"
              href="./assets/docs/${encodeURI(item.file)}" download="${item.file}" onclick="triggerDownload('${item.file}')">
              <span class="material-symbols-outlined text-[18px]">download</span>
              <span>Download Official Form (PDF)</span>
            </a>
          </div>
        </article>`;
    }).join('');
  }

  document.querySelectorAll('.downloads-nav-menu').forEach((menu) => {
    menu.innerHTML = [
      { id: 'general', label: 'General Files' },
      { id: 'tier2', label: 'Tier 2' },
      { id: 'tier3', label: 'Tier 3 (CLOGSAG Fund)' },
      { id: 'pempamsie', label: 'Pempamsie Housing Files' }
    ].map((category) => {
      const items = documents.filter((item) => item.category === category.id);
      return `<li class="downloads-nav-category">
        <button class="downloads-nav-category-toggle" type="button" aria-expanded="false" aria-controls="downloads-files-${category.id}">
          <span>${category.label}</span><span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>
        <ul id="downloads-files-${category.id}" class="downloads-nav-files">${items.map((item) => `
          <li><a href="./downloads.html#download-${item.id}">${item.title}</a></li>
        `).join('')}</ul>
      </li>`;
    }).join('');
  });
}

function initDownloadCenter() {
  const searchInput = document.getElementById('formSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterPills = document.querySelectorAll('.category-filter-btn');
  const noResultsNotice = document.getElementById('noResultsNotice');
  let currentCategory = 'all';

  document.querySelectorAll('.downloads-nav-menu').forEach((menu) => {
    menu.addEventListener('click', (event) => {
      const toggle = event.target.closest('.downloads-nav-category-toggle');
      if (!toggle) return;
      const category = toggle.closest('.downloads-nav-category');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      menu.querySelectorAll('.downloads-nav-category-toggle').forEach((button) => {
        button.setAttribute('aria-expanded', 'false');
        button.closest('.downloads-nav-category').classList.remove('expanded');
      });
      if (!expanded) {
        toggle.setAttribute('aria-expanded', 'true');
        category.classList.add('expanded');
      }
    });
  });

  const targetId = window.location.hash.slice(1);
  if (targetId.indexOf('download-') === 0) {
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      }
    });
  }

  function filterDocuments() {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    let visibleCount = 0;

    document.querySelectorAll('.form-card').forEach((card) => {
      const matchesCategory = currentCategory === 'all' || card.dataset.category === currentCategory;
      const cardText = `${card.innerText} ${card.dataset.keywords || ''}`.toLowerCase();
      const matchesQuery = !query || cardText.includes(query);
      const visible = matchesCategory && matchesQuery;

      card.style.display = visible ? '' : 'none';
      if (visible) visibleCount++;
    });

    if (clearSearchBtn) clearSearchBtn.classList.toggle('visible', Boolean(query));
    if (noResultsNotice) noResultsNotice.style.display = visibleCount === 0 ? 'flex' : 'none';
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      currentCategory = pill.dataset.category || 'all';
      filterPills.forEach((item) => item.classList.toggle('active', item === pill));
      filterDocuments();
    });
  });

  if (searchInput) searchInput.addEventListener('input', filterDocuments);
  if (clearSearchBtn) clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    filterDocuments();
  });

  window.resetDownloadLibrary = () => {
    if (searchInput) searchInput.value = '';
    currentCategory = 'all';
    filterPills.forEach((pill) => pill.classList.toggle('active', pill.dataset.category === 'all'));
    filterDocuments();
  };

  filterDocuments();
}
