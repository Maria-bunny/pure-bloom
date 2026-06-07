/**
 * Pure&Bloom — Products page
 * Filter products by skin type, purpose, and effect
 */

(function () {
  'use strict';

  const productsGrid = document.querySelector('.products-grid');
  if (!productsGrid) return;

  const productCards = productsGrid.querySelectorAll('.product-card');
  const emptyMessage = document.querySelector('.products-empty');
  const filterButtons = document.querySelectorAll('.filter-btn');

  /* Active filters state */
  const activeFilters = {
    skin: 'all',
    purpose: 'all',
    effect: 'all'
  };

  /**
   * Apply all active filters to product cards
   */
  function applyFilters() {
    let visibleCount = 0;

    productCards.forEach(function (card) {
      const skin = card.dataset.skin;
      const purpose = card.dataset.purpose;
      const effect = card.dataset.effect;

      const skinMatch = activeFilters.skin === 'all' || skin === activeFilters.skin;
      const purposeMatch = activeFilters.purpose === 'all' || purpose === activeFilters.purpose;
      const effectMatch = activeFilters.effect === 'all' || effect === activeFilters.effect;

      if (skinMatch && purposeMatch && effectMatch) {
        card.classList.remove('product-card--hidden');
        card.classList.add('product-card--fade-in');
        visibleCount++;
      } else {
        card.classList.add('product-card--hidden');
        card.classList.remove('product-card--fade-in');
      }
    });

    /* Show/hide empty state */
    if (emptyMessage) {
      if (visibleCount === 0) {
        emptyMessage.classList.add('products-empty--visible');
      } else {
        emptyMessage.classList.remove('products-empty--visible');
      }
    }
  }

  /**
   * Handle filter button clicks
   */
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filterType = btn.dataset.filter;
      const filterValue = btn.dataset.value;

      /* Update active state within same filter group */
      document
        .querySelectorAll('.filter-btn[data-filter="' + filterType + '"]')
        .forEach(function (sibling) {
          sibling.classList.remove('filter-btn--active');
        });

      btn.classList.add('filter-btn--active');
      activeFilters[filterType] = filterValue;
      applyFilters();
    });
  });

  /* Initial render */
  applyFilters();
})();
