/**
 * HEDGE PENSIONS TRUST - SCHEMES FILTER LOGIC
 * Category Filtering for Mandatory, Voluntary, and Institutional Schemes
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.scheme-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Clear active styles
      filterButtons.forEach(btn => {
        btn.classList.remove('bg-surface-card', 'text-text-primary', 'shadow-sm');
        btn.classList.add('text-text-secondary');
      });

      // Add active style to selected button
      button.classList.add('bg-surface-card', 'text-text-primary', 'shadow-sm');
      button.classList.remove('text-text-secondary');

      const btnId = button.id;
      let selectedFilter = 'all';
      if (btnId === 'filter-pensions') selectedFilter = 'pensions';
      else if (btnId === 'filter-admin') selectedFilter = 'admin';
      else if (btnId === 'filter-housing') selectedFilter = 'housing';

      cards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        if (selectedFilter === 'all' || category.includes(selectedFilter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
