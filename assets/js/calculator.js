/**
 * HEDGE PENSIONS TRUST - RETIREMENT NEST EGG ESTIMATOR
 * Actuarial Compounding Future Value Calculator (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNestEggCalculator();
});

function initNestEggCalculator() {
  const salarySlider = document.getElementById('calcSalarySlider');
  const yearsSlider = document.getElementById('calcYearsSlider');
  const tier3Slider = document.getElementById('calcTier3Slider');

  const salaryDisplay = document.getElementById('calcSalaryVal');
  const yearsDisplay = document.getElementById('calcYearsVal');
  const tier3Display = document.getElementById('calcTier3Val');

  const projectedLumpSum = document.getElementById('calcProjectedLumpSum');
  const tier2Portion = document.getElementById('calcTier2Portion');
  const tier3Portion = document.getElementById('calcTier3Portion');
  const monthlyDepositTotal = document.getElementById('calcMonthlyDepositTotal');

  if (!salarySlider || !yearsSlider || !tier3Slider) return;

  function calculate() {
    const salary = parseFloat(salarySlider.value) || 0;
    const years = parseFloat(yearsSlider.value) || 1;
    const tier3Pct = parseFloat(tier3Slider.value) || 0;

    // Display formatted values
    if (salaryDisplay) salaryDisplay.textContent = 'GH? ' + salary.toLocaleString('en-US');
    if (yearsDisplay) yearsDisplay.textContent = years + (years === 1 ? ' Year' : ' Years');
    if (tier3Display) tier3Display.textContent = tier3Pct.toFixed(1) + '%';

    // Monthly Contributions
    // Tier 2: 5% mandatory under Act 766
    const monthlyT2 = salary * 0.05;
    // Tier 3: Voluntary employee/employer contribution
    const monthlyT3 = salary * (tier3Pct / 100);
    const totalMonthly = monthlyT2 + monthlyT3;

    if (monthlyDepositTotal) {
      monthlyDepositTotal.textContent = 'GH? ' + Math.round(totalMonthly).toLocaleString('en-US') + ' / month';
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

    if (projectedLumpSum) projectedLumpSum.textContent = 'GH? ' + totalFV.toLocaleString('en-US');
    if (tier2Portion) tier2Portion.textContent = 'GH? ' + fvT2.toLocaleString('en-US');
    if (tier3Portion) tier3Portion.textContent = 'GH? ' + fvT3.toLocaleString('en-US');
  }

  // Event Listeners
  salarySlider.addEventListener('input', calculate);
  yearsSlider.addEventListener('input', calculate);
  tier3Slider.addEventListener('input', calculate);

  // Quick Preset Buttons
  const presetButtons = document.querySelectorAll('.js-calc-preset');
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = btn.getAttribute('data-salary');
      const y = btn.getAttribute('data-years');
      const t = btn.getAttribute('data-t3');

      if (s) salarySlider.value = s;
      if (y) yearsSlider.value = y;
      if (t) tier3Slider.value = t;

      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      calculate();
    });
  });

  // Action Button to request official projection report
  const requestConsultationBtn = document.getElementById('calcConsultationBtn');
  if (requestConsultationBtn) {
    requestConsultationBtn.addEventListener('click', () => {
      if (typeof window.showToast === 'function') {
        window.showToast('Pension consultation request queued! Our certified trustee advisor will reach out to you within 24 hours.', 'check_circle');
      }
    });
  }

  // Initial Run
  calculate();
}
