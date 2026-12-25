// Page One — v2 interactions: sticky header, reveal on scroll, hero parallax,
// mobile nav and product search. No libraries.
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.getElementById('header');
  var hero = document.querySelector('.hero');
  var heroMedia = document.getElementById('heroMedia');
  var ticking = false;

  function update() {
    var y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle('is-stuck', y > 24);

    if (heroMedia && hero && !reduce && window.innerWidth > 880) {
      var h = hero.offsetHeight || 760;
      var shift = Math.min(y, h) * 0.16;
      heroMedia.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
    }
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  /* Reveal on scroll */
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Mobile navigation */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('nav--open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* mobile sticky shop bar */
  var bar = document.getElementById('shopbar');
  if (bar) {
    var showBar = function () {
      var past = window.scrollY > window.innerHeight * 0.8;
      bar.classList.toggle('is-on', past);
    };
    window.addEventListener('scroll', showBar, { passive: true });
    showBar();
  }

})();
