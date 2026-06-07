/**
 * Pure&Bloom — Brandbook page
 * Sticky nav highlighting and smooth scroll to sections
 */

(function () {
  'use strict';

  const navLinks = document.querySelectorAll('.brandbook-nav__link');
  const sections = document.querySelectorAll('.brandbook-section[id]');

  if (navLinks.length === 0) return;

  /* Smooth scroll on nav click */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = link.getAttribute('href').replace('#', '');
      const target = document.getElementById(targetId);
      if (target) {
        const offset = 100;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* Highlight active section on scroll */
  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.remove('brandbook-nav__link--active');
              if (link.getAttribute('href') === '#' + id) {
                link.classList.add('brandbook-nav__link--active');
              }
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
