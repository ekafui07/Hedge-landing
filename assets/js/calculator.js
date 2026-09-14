/**
 * HEDGE PENSIONS TRUST - TIER 3 PROVIDENT FUND & EXIT PAYOUT ESTIMATOR
 * Actuarial Compounding Future Value & Tax Shield Calculator (Vanilla JS)
 *
 * Tier 3 voluntary contributions qualify for statutory tax-exempt relief
 * between 5.0% (minimum tax-free) and 16.5% (maximum tax relief) of basic salary
 * under the National Pensions Act (Act 766) & Income Tax Act (Act 896).
 */

document.addEventListener('DOMContentLoaded', () => {
  initTier3PensionEstimator();
});

if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initTier3PensionEstimator();
}

function initTier3PensionEstimator() {
  const salaryInput = document.getElementById('salary-input') || document.getElementById('calcSalarySlider');
  const tier3Input = document.getElementById('tier3-input') || document.getElementById('calcTier3Slider');
  const yieldInput = document.getElementById('yield-input');
  const yearsInput = document.getElementById('years-input') || document.getElementById('calcYearsSlider');

  const projectedLumpSum = document.getElementById('projected-lump');
  const monthlyDepositTotal = document.getElementById('monthly-deposit-total');
  const taxShieldTotal = document.getElementById('tax-shield-total');
  const t3PrincipalTotal = document.getElementById('t3-principal-total') || document.getElementById('calc-val-deposits');
  const t3InterestTotal = document.getElementById('t3-interest-total') || document.getElementById('calc-val-interest');
  const t2ParallelTotal = document.getElementById('t2-parallel-total') || document.getElementById('t2-portion');
  const calcAssumptionText = document.getElementById('calc-assumption-text');

  // Keep legacy element handles so any legacy layout stays intact
  const tier2Portion = document.getElementById('t2-portion');
  const tier3Portion = document.getElementById('t3-portion');

  if (!salaryInput || !yearsInput || !tier3Input) return;

  if (salaryInput.dataset.calcBound === 'true') return;
  salaryInput.dataset.calcBound = 'true';

  function calculate() {
    const salary = Math.max(0, parseFloat(salaryInput.value) || 0);
    const tier3Pct = Math.max(0, parseFloat(tier3Input.value) || 0);
    const annualYieldPct = Math.max(1, parseFloat(yieldInput ? yieldInput.value : 16.5) || 16.5);
    const years = Math.max(1, parseFloat(yearsInput.value) || 1);

    const annualRate = annualYieldPct / 100.0;
    const monthlyRate = annualRate / 12.0;
    const totalMonths = years * 12;

    // Monthly Tier 3 Voluntary Contribution
    const monthlyT3 = salary * (tier3Pct / 100.0);

    // Monthly Tier 2 Statutory (5% under Act 766) for parallel retirement benefit
    const monthlyT2 = salary * 0.05;

    // Ordinary Annuity Future Value formula: FV = P * [((1 + r)^n - 1) / r]
    function computeFV(pmt) {
      if (pmt <= 0) return 0;
      return pmt * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    }

    const fvT3 = Math.round(computeFV(monthlyT3));
    const fvT2 = Math.round(computeFV(monthlyT2));

    // Principal cash deposits and pure compounding interest yield
    const totalDeposits = Math.round(monthlyT3 * totalMonths);
    const totalInterest = Math.max(0, fvT3 - totalDeposits);

    // Monthly PAYE Tax Shield Savings (approx 25% marginal income tax relief in Ghana)
    const monthlyTaxRelief = Math.round(monthlyT3 * 0.25);

    // Update Main Hero Exit Payout
    if (projectedLumpSum) {
      projectedLumpSum.textContent = 'GH₵ ' + fvT3.toLocaleString('en-US');
    }

    // Dynamic Assumption Subtitle
    if (calcAssumptionText) {
      calcAssumptionText.textContent = `Based on ${annualYieldPct.toFixed(1)}% p.a. compound yield over ${years} year${years === 1 ? '' : 's'} of contributions`;
    }

    // Monthly Metrics
    if (monthlyDepositTotal) {
      monthlyDepositTotal.textContent = 'GH₵ ' + Math.round(monthlyT3).toLocaleString('en-US') + ' / month';
    }
    if (taxShieldTotal) {
      taxShieldTotal.textContent = 'GH₵ ' + monthlyTaxRelief.toLocaleString('en-US') + ' / month saved';
    }

    // Grid Metrics
    if (t3PrincipalTotal) {
      t3PrincipalTotal.textContent = 'GH₵ ' + totalDeposits.toLocaleString('en-US');
    }
    if (t3InterestTotal) {
      t3InterestTotal.textContent = 'GH₵ ' + totalInterest.toLocaleString('en-US');
    }
    if (t2ParallelTotal) {
      t2ParallelTotal.textContent = 'GH₵ ' + fvT2.toLocaleString('en-US');
    }

    // Legacy Fallbacks
    if (tier2Portion) {
      tier2Portion.textContent = 'GH₵ ' + fvT2.toLocaleString('en-US');
    }
    if (tier3Portion) {
      tier3Portion.textContent = 'GH₵ ' + fvT3.toLocaleString('en-US');
    }

    // Ratios & Progress Bar
    const depositPct = fvT3 > 0 ? Math.min(95, Math.max(5, Math.round((totalDeposits / fvT3) * 100))) : 25;
    const interestPct = 100 - depositPct;

    const barDeposits = document.getElementById('calc-bar-deposits');
    const barInterest = document.getElementById('calc-bar-interest');
    const valDeposits = document.getElementById('calc-val-deposits');
    const valInterest = document.getElementById('calc-val-interest');
    const pctDeposits = document.getElementById('calc-pct-deposits');
    const pctInterest = document.getElementById('calc-pct-interest');
    const insightInterest = document.getElementById('calc-insight-interest');

    if (barDeposits) barDeposits.style.width = depositPct + '%';
    if (barInterest) barInterest.style.width = interestPct + '%';
    if (valDeposits) valDeposits.textContent = 'GH₵ ' + totalDeposits.toLocaleString('en-US');
    if (valInterest) valInterest.textContent = 'GH₵ ' + totalInterest.toLocaleString('en-US');
    if (pctDeposits) pctDeposits.textContent = depositPct + '%';
    if (pctInterest) pctInterest.textContent = interestPct + '%';
    if (insightInterest) insightInterest.textContent = 'GH₵ ' + totalInterest.toLocaleString('en-US');
  }

  function syncChips(selector, inputEl) {
    const chips = document.querySelectorAll(selector);
    if (!chips.length || !inputEl) return;
    const currentVal = parseFloat(inputEl.value);

    chips.forEach(chip => {
      const chipVal = parseFloat(chip.getAttribute('data-val'));
      if (!isNaN(currentVal) && !isNaN(chipVal) && Math.abs(currentVal - chipVal) < 0.01) {
        chip.classList.add('chip-active');
        chip.setAttribute('aria-pressed', 'true');
      } else {
        chip.classList.remove('chip-active');
        chip.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function handleInputChange() {
    calculate();
    syncChips('.js-salary-chip', salaryInput);
    syncChips('.js-tier3-chip', tier3Input);
    if (yieldInput) syncChips('.js-yield-chip', yieldInput);
    syncChips('.js-years-chip', yearsInput);
  }

  // Real-time Event Listeners
  [salaryInput, tier3Input, yieldInput, yearsInput].forEach(el => {
    if (!el) return;
    ['input', 'change', 'keyup'].forEach(evt => {
      el.addEventListener(evt, handleInputChange);
    });
  });

  // Preset Buttons Setup
  const setupPresetChips = (selector, targetInput) => {
    if (!targetInput) return;
    const chips = document.querySelectorAll(selector);
    chips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.preventDefault();
        const val = chip.getAttribute('data-val');
        if (val !== null) {
          targetInput.value = val;
          handleInputChange();
        }
      });
    });
  };

  setupPresetChips('.js-salary-chip', salaryInput);
  setupPresetChips('.js-tier3-chip', tier3Input);
  setupPresetChips('.js-yield-chip', yieldInput);
  setupPresetChips('.js-years-chip', yearsInput);

  // Initial Calculation & Selection Sync
  handleInputChange();
}
