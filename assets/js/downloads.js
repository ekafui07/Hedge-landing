/**
 * HEDGE PENSIONS TRUST - DOCUMENT DOWNLOAD CENTER
 * Forms that cover two tiers exist twice in assets/docs and are listed once here.
 * Each requirements list follows what is printed on that PDF.
 * Order here is the order on the page: joining, claims, changes, CLOGSAG Fund, housing, complaints.
 */

const documents = [
  {
    id: 'tier-2-enrollment',
    title: 'Tier 2 Enrollment Form',
    file: 'Tier_2_Enrollment  or application_Form.pdf',
    category: 'tier2',
    size: '3.50 MB',
    icon: 'how_to_reg',
    keywords: 'tier 2 enrollment application occupational pension',
    description: 'Join the Hedge Master Trust Occupational Pension Scheme (Tier 2).',
    requirements: [
      'Passport photograph.',
      'Fill in every field in capital letters.',
      'Your Head of Department must sign and stamp the last page.'
    ]
  },
  {
    id: 'tier-3-enrollment',
    title: 'Tier 3 Enrollment Form',
    file: 'TIER 3 APPLICATION FORM.pdf',
    category: 'tier3',
    size: '4.91 MB',
    icon: 'savings',
    keywords: 'tier 3 enrollment application provident fund pempamsie',
    description: 'Join the Pempamsie Fund (Tier 3).',
    requirements: [
      'Passport photograph.',
      'Government employees: your mandate form.',
      'Your Head of Department must sign and stamp the declaration page.'
    ]
  },
  {
    id: 'tier-3-enrollment-short',
    title: 'Tier 3 Enrollment Form (Short Version)',
    file: 'Tier_3_Enrollment_Form_0001.pdf',
    category: 'tier3',
    size: '0.67 MB',
    icon: 'savings',
    keywords: 'tier 3 enrollment pempamsie fund cagd mandate',
    description: 'A shorter, two-page form for joining the Pempamsie Fund (Tier 3).',
    requirements: [
      'Passport photograph.',
      'If you are paid through CAGD: your mandate number.'
    ]
  },
  {
    id: 'tier-2-claim',
    title: 'Tier 2 Retirement Claim Form',
    file: 'tier 2 retirement claim form.pdf',
    category: 'tier2',
    size: '0.41 MB',
    icon: 'payments',
    keywords: 'tier 2 retirement claim benefits withdrawal',
    description: 'Claim your Tier 2 benefits when you retire. The same form covers total incapacity and leaving Ghana permanently.',
    requirements: [
      'Official retirement letter.',
      'Recent passport-sized photograph.',
      'Copy of a cheque leaflet or bank statement.',
      'Last payslip (original and one copy).',
      'Valid ID (original and one copy).'
    ]
  },
  {
    id: 'tier-3-retirement',
    title: 'Tier 3 Retirement Claim Form',
    file: 'retirement claim form tier 3_0001.pdf',
    category: 'tier3',
    size: '0.42 MB',
    icon: 'event_available',
    keywords: 'tier 3 retirement claim provident fund',
    description: 'Claim your Tier 3 benefits when you retire. The same form covers total incapacity and leaving Ghana permanently.',
    requirements: [
      'Official retirement letter.',
      'Recent passport-sized photograph.',
      'Copy of a cheque leaflet or bank statement.',
      'Last payslip (original and one copy).',
      'Valid ID (original and one copy).'
    ]
  },
  {
    id: 'survivor-claim',
    title: 'Survivor Claim Form (Tier 2 & Tier 3)',
    file: 'survivors claim form tier 2_0001.pdf',
    category: 'general',
    size: '0.47 MB',
    icon: 'family_restroom',
    keywords: 'survivor deceased beneficiary estate claim tier 2 tier 3',
    description: 'Claim the benefits of a member who has died. The same form covers Tier 2 and Tier 3.',
    requirements: [
      "For the member who died: employer's confirmation letter, death certificate or burial permit, and obituary.",
      'For you, the claimant: recent passport-sized photograph, valid ID (original and one copy), and a cheque leaflet or bank statement.',
      'If you are not a named beneficiary: letters of administration, probate or a will.'
    ]
  },
  {
    id: 'member-update-scheme',
    title: 'Member Update Form (Tier 2 & Tier 3)',
    file: 'member update form tier 2_0001.pdf',
    category: 'general',
    size: '0.33 MB',
    icon: 'manage_accounts',
    keywords: 'member update form tier 2 tier 3 pempamsie beneficiary',
    description: 'Change your contact details, ID, marital status or beneficiaries. The same form covers Tier 2 and the Pempamsie Fund (Tier 3).',
    requirements: [
      'Passport-sized photograph.',
      'Your signature and the official stamp marked on the form.'
    ]
  },
  {
    id: 'member-porting',
    title: 'Member Porting Form (Tier 2 & Tier 3)',
    file: 'tier 2 member porting form_0001.pdf',
    category: 'general',
    size: '0.41 MB',
    icon: 'swap_horiz',
    keywords: 'member porting transfer tier 2 tier 3 previous trustee',
    description: 'Move your contributions to Hedge Pensions Trust from another trustee. The same form covers Tier 2 and Tier 3.',
    requirements: [
      'Recent passport-sized photograph.',
      'Copy of a valid national ID.',
      'Statement from your previous trustee.'
    ]
  },
  {
    id: 'pempamsie-increment',
    title: 'Pempamsie Fund Increment Form',
    file: 'increament form for tier 3 (pempamsie fund)_0001.pdf',
    category: 'tier3',
    size: '0.34 MB',
    icon: 'trending_up',
    keywords: 'pempamsie fund tier 3 increment contribution top up',
    description: 'Increase your monthly Pempamsie Fund (Tier 3) contribution.',
    requirements: []
  },
  {
    id: 'clogsag-increment-deduction',
    title: 'CLOGSAG Fund Increment Form',
    file: 'CLOGSAG INCREAMENT AND DEDUCTION FORM_0001.pdf',
    category: 'tier3',
    size: '0.48 MB',
    icon: 'tune',
    keywords: 'clogsag fund increment contribution deduction payslip',
    description: 'Increase your monthly CLOGSAG Fund contribution.',
    requirements: [
      'Current payslip.',
      'Recent passport-sized photograph.',
      'Mandate form and OTP.',
      'Coloured copy of your Ghana Card.'
    ]
  },
  {
    id: 'clogsag-withdrawal-retirement',
    title: 'CLOGSAG Fund Withdrawal Form',
    file: 'clogsag fund partial for withdrawal, retiremnet and stoppage_0001.pdf',
    category: 'tier3',
    size: '0.50 MB',
    icon: 'account_balance_wallet',
    keywords: 'clogsag fund partial withdrawal retirement stoppage',
    description: 'Withdraw part of your CLOGSAG Fund savings, claim your retirement benefit, or stop contributing and ask for a refund.',
    requirements: [
      'Partial withdrawal: current payslip and valid national ID.',
      'Retirement: current payslip, official retirement letter, valid national ID, a cheque leaflet or bank statement, and a passport photograph.'
    ]
  },
  {
    id: 'clogsag-instant-loan',
    title: 'CLOGSAG Instant Loan Form',
    file: 'CLOGSAG INSTANT LOAN APPLICATION FORM_0001.pdf',
    category: 'tier3',
    size: '0.72 MB',
    icon: 'account_balance',
    keywords: 'clogsag instant loan application payslip mandate otp bank',
    description: 'Apply for a CLOGSAG instant loan, repaid through monthly deductions.',
    requirements: [
      'Current payslip.',
      'Passport photograph.',
      'Mandate form and OTP.',
      'Coloured copy of your Ghana Card.',
      'Proof of your bank details.',
      'Your Head of Department must sign and stamp the endorsement section.'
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
    description: 'Rejoin the CLOGSAG Fund.',
    requirements: [
      'Passport photograph.'
    ]
  },
  {
    id: 'eligibility-supporting-docs',
    title: 'Pempamsie Housing Eligibility and Documents',
    file: 'ELIGIBILITY AND SUPPORTING DOC FILES_0001.pdf',
    category: 'pempamsie',
    size: '0.28 MB',
    icon: 'assignment',
    keywords: 'pempamsie eligibility supporting documents land building permit',
    description: 'Who can apply: CLOGSAG members who contribute to Tier 2 and the Pempamsie Fund (Tier 3), have paid into the CLOGSAG Fund for at least five years, and can afford the repayments.',
    requirements: [
      'Land title or indenture. Land documents must be originals, and indentures need stamp duty and a barcode.',
      'Building permit, or a receipt showing it is being processed.',
      'Mandate form and current payslip.',
      'Coloured copy of your Ghana Card and two passport photographs.',
      'Proof of your bank details.'
    ]
  },
  {
    id: 'pempamsie-housing-application',
    title: 'Pempamsie Housing Scheme Application Form',
    file: 'Pempamsie_Housing_Scheme_Application_Form.pdf',
    category: 'pempamsie',
    size: '0.72 MB',
    icon: 'home_work',
    keywords: 'pempamsie housing scheme mortgage application',
    description: 'Apply for a mortgage to buy land for, build, complete or extend your main home.',
    requirements: [
      'Fill in the form in block letters. Incomplete forms are not processed.',
      'Land title or indenture, with coloured copies of the indenture and site plan. Land documents must be originals, and indentures need stamp duty and a barcode.',
      'Building permit, or a receipt showing it is being processed.',
      'Coloured copy of your Ghana Card and your most recent payslip.',
      'Two passport photographs.',
      'Mandate form and OTP, and proof of your bank details.',
      'Your Head of Department must complete, sign and stamp the employer sections.'
    ]
  },
  {
    id: 'client-complaint',
    title: 'Client Complaint Reporting Form',
    file: 'client complaint reporting form_0001.pdf',
    category: 'general',
    size: '0.42 MB',
    icon: 'report',
    keywords: 'client complaint feedback reporting',
    description: 'Report a problem with a Hedge Pensions Trust product or service.',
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
              Before you submit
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
              href="./assets/docs/${encodeURI(item.file)}" download="${item.title}.pdf" aria-label="Download PDF: ${item.title}" onclick="triggerDownload('${item.title}')">
              <span class="material-symbols-outlined text-[18px]">download</span>
              <span>Download PDF</span>
            </a>
          </div>
        </article>`;
    }).join('');
  }

  document.querySelectorAll('.downloads-nav-menu').forEach((menu) => {
    menu.innerHTML = [
      { id: 'general', label: 'General' },
      { id: 'tier2', label: 'Tier 2' },
      { id: 'tier3', label: 'Tier 3 & CLOGSAG Fund' },
      { id: 'pempamsie', label: 'Pempamsie Housing' }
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
