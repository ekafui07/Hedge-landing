/**
 * HEDGE PENSIONS TRUST - PENSION TIER RETURNS ESTIMATOR
 * Actuarial Compounding Future Value Calculator (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  initPensionTierEstimator();
});

// Also initialize immediately if DOM is already ready
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initPensionTierEstimator();
}

function initPensionTierEstimator() {
  const salaryInput = document.getElementById('salary-input') || document.getElementById('calcSalarySlider') || document.getElementById('salary-slider');
  const yearsInput = document.getElementById('years-input') || document.getElementById('calcYearsSlider') || document.getElementById('years-slider');
  const tier3Input = document.getElementById('tier3-input') || document.getElementById('calcTier3Slider') || document.getElementById('tier3-slider');

  const salaryDisplay = document.getElementById('salary-val') || document.getElementById('calcSalaryVal');
  const yearsDisplay = document.getElementById('years-val') || document.getElementById('calcYearsVal');
  const tier3Display = document.getElementById('tier3-val') || document.getElementById('calcTier3Val');

  const projectedLumpSum = document.getElementById('projected-lump') || document.getElementById('calcProjectedLumpSum');
  const tier2Portion = document.getElementById('t2-portion') || document.getElementById('calcTier2Portion');
  const tier3Portion = document.getElementById('t3-portion') || document.getElementById('calcTier3Portion');
  const monthlyDepositTotal = document.getElementById('monthly-deposit-total') || document.getElementById('calcMonthlyDepositTotal');

  if (!salaryInput || !yearsInput || !tier3Input) return;

  // Prevent double binding if called multiple times
  if (salaryInput.dataset.calcBound === 'true') return;
  salaryInput.dataset.calcBound = 'true';

  function calculate() {
    const salary = Math.max(0, parseFloat(salaryInput.value) || 0);
    const years = Math.max(1, parseFloat(yearsInput.value) || 1);
    const tier3Pct = Math.max(0, parseFloat(tier3Input.value) || 0);

    // Display formatted values if badges exist
    if (salaryDisplay) salaryDisplay.textContent = 'GH₵ ' + salary.toLocaleString('en-US');
    if (yearsDisplay) yearsDisplay.textContent = years + (years === 1 ? ' Year' : ' Years');
    if (tier3Display) tier3Display.textContent = tier3Pct.toFixed(1) + '%';

    // Monthly Contributions
    // Tier 2: 5% statutory under Act 766
    const monthlyT2 = salary * 0.05;
    // Tier 3: Voluntary personal contribution
    const monthlyT3 = salary * (tier3Pct / 100);
    const totalMonthly = monthlyT2 + monthlyT3;

    if (monthlyDepositTotal) {
      monthlyDepositTotal.textContent = 'GH₵ ' + Math.round(totalMonthly).toLocaleString('en-US') + ' / month';
    }

    // Conservative annualized compounding return: 12.5% p.a.
    const annualRate = 0.125;
    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;

    // Future Value Formula: FV = P * [((1 + r)^n - 1) / r]
    function computeFV(monthlyDeposit) {
      if (monthlyDeposit <= 0) return 0;
      return monthlyDeposit * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    }

    const fvT2 = Math.round(computeFV(monthlyT2));
    const fvT3 = Math.round(computeFV(monthlyT3));
    const totalFV = fvT2 + fvT3;

    if (projectedLumpSum) projectedLumpSum.textContent = 'GH₵ ' + totalFV.toLocaleString('en-US');
    if (tier2Portion) tier2Portion.textContent = 'GH₵ ' + fvT2.toLocaleString('en-US');
    if (tier3Portion) tier3Portion.textContent = 'GH₵ ' + fvT3.toLocaleString('en-US');

    // Total actual member cash deposits over the investment horizon
    const totalDeposits = Math.round(totalMonthly * totalMonths);
    const totalInterest = Math.max(0, totalFV - totalDeposits);
    const depositPct = totalFV > 0 ? Math.min(95, Math.max(5, Math.round((totalDeposits / totalFV) * 100))) : 30;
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

  /**
   * Synchronize preset chips with the input value:
   * - If the typed value matches a preset chip's data-val, select ONLY that chip.
   * - If the user enters a custom amount that does NOT match any preset, UNSELECT all preset chips.
   */
  function syncChips(selector, inputEl) {
    const chips = document.querySelectorAll(selector);
    if (!chips.length || !inputEl) return;
    const currentVal = parseFloat(inputEl.value);

    chips.forEach(chip => {
      const chipVal = parseFloat(chip.getAttribute('data-val'));
      if (!isNaN(currentVal) && !isNaN(chipVal) && currentVal === chipVal) {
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
    syncChips('.js-years-chip', yearsInput);
    syncChips('.js-tier3-chip', tier3Input);
  }

  // Event Listeners for real-time keystroke and change updates
  ['input', 'change', 'keyup'].forEach(evt => {
    salaryInput.addEventListener(evt, handleInputChange);
    yearsInput.addEventListener(evt, handleInputChange);
    tier3Input.addEventListener(evt, handleInputChange);
  });

  // Preset Buttons for quick selection
  const setupPresetChips = (selector, targetInput) => {
    const chips = document.querySelectorAll(selector);
    chips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.preventDefault();
        const val = chip.getAttribute('data-val');
        if (val !== null && targetInput) {
          targetInput.value = val;
          handleInputChange();
        }
      });
    });
  };

  setupPresetChips('.js-salary-chip', salaryInput);
  setupPresetChips('.js-years-chip', yearsInput);
  setupPresetChips('.js-tier3-chip', tier3Input);

  // Legacy preset support
  const legacyPresetButtons = document.querySelectorAll('.js-calc-preset');
  legacyPresetButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const s = btn.getAttribute('data-salary');
      const y = btn.getAttribute('data-years');
      const t = btn.getAttribute('data-t3');

      if (s) salaryInput.value = s;
      if (y) yearsInput.value = y;
      if (t) tier3Input.value = t;

      legacyPresetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      handleInputChange();
    });
  });

  // Action Button
  const requestConsultationBtn = document.getElementById('calcConsultationBtn');
  if (requestConsultationBtn) {
    requestConsultationBtn.addEventListener('click', () => {
      if (typeof window.showToast === 'function') {
        window.showToast('Pension consultation request queued! Our certified trustee advisor will reach out to you within 24 hours.', 'check_circle');
      }
    });
  }

  // Initial Calculation & Selection Sync
  handleInputChange();
}
