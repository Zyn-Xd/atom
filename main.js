/* ============================================================
   VORTEX  —  main.js
   ============================================================ */
(function () {
  'use strict';

  /* ──────────────────────────────────────────────
     1.  HERO SCROLL FADE
         As the user scrolls, the hero section
         fades out and gently slides upward —
         identical behaviour to atoms.co
     ────────────────────────────────────────────── */
  var hero   = document.getElementById('hero');
  var heroH  = hero.offsetHeight;

  function onScroll() {
    var y = window.pageYOffset;

    // Recalculate in case of resize
    heroH = hero.offsetHeight;

    // Fade: 1 → 0 over the first 50% of the hero's height
    var progress = Math.min(y / (heroH * 0.5), 1);
    var opacity  = 1 - progress;

    // Parallax drift upward
    var drift = y * 0.15;

    hero.style.opacity   = opacity;
    hero.style.transform = 'translateY(-' + drift + 'px)';
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  /* ──────────────────────────────────────────────
     2.  NAVBAR — add border when scrolled
     ────────────────────────────────────────────── */
  var navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ──────────────────────────────────────────────
     3.  COMPANY ROWS — staggered reveal on scroll
     ────────────────────────────────────────────── */
  var rows = document.querySelectorAll('.company-item');

  // Skip muted row from stagger (it stays at low opacity via CSS)
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var el    = entry.target;
      var index = Array.prototype.indexOf.call(rows, el);
      var delay = index * 60; // 60ms between each row

      setTimeout(function () {
        el.classList.add('is-visible');
      }, delay);

      observer.unobserve(el);
    });
  }, {
    threshold:   0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  rows.forEach(function (row) {
    // Don't animate the muted placeholder row
    if (row.classList.contains('company-item--muted')) {
      row.style.opacity   = '0.4';
      row.style.transform = 'none';
      row.style.transition = 'none';
    } else {
      observer.observe(row);
    }
  });

})();
