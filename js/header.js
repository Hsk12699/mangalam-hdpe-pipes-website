/**
 * header.js — Sticky Header & Navbar Scroll Behaviour
 * Gushwork Assignment — Mangalam HDPE Pipes
*/

(function () {
  'use strict';

  /* ---- Element references ---- */
  const stickyHeader = document.getElementById('stickyHeader');
  const stickyBar    = document.getElementById('stickyBar');
  const navbar       = document.getElementById('navbar');
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobileMenu');
  const mobileLinks  = document.querySelectorAll('.mobile-link');
  const body         = document.body;

  /* ---- State ---- */
  let lastScrollY   = 0;
  let ticking       = false;
  let mobileOpen    = false;

  function getFoldThreshold() {
    return window.innerHeight * 0.9;
  }

  function updateHeader() {
    const scrollY = window.scrollY;

    /* --- Old sticky header (if still in DOM) --- */
    if (stickyHeader) {
      if (scrollY > getFoldThreshold()) {
        stickyHeader.classList.add('is-visible');
        stickyHeader.removeAttribute('aria-hidden');
        body.classList.add('sticky-active');
      } else {
        stickyHeader.classList.remove('is-visible');
        stickyHeader.setAttribute('aria-hidden', 'true');
        body.classList.remove('sticky-active');
      }
    }

    /* --- New sticky bar --- */
    if (stickyBar) {
      if (scrollY > getFoldThreshold()) {
        stickyBar.classList.add('is-visible');
        stickyBar.removeAttribute('aria-hidden');
      } else {
        stickyBar.classList.remove('is-visible');
        stickyBar.setAttribute('aria-hidden', 'true');
      }
    }

    /* --- Navbar glass effect on any scroll --- */
    if (navbar) {
      if (scrollY > 10) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }

    lastScrollY = scrollY;
    ticking     = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  updateHeader();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateHeader, { passive: true });

/* ============================================================
     MOBILE HAMBURGER MENU
============================================================ */
  function openMobileMenu() {
    mobileOpen = true;
    mobileMenu.classList.add('is-open');
    hamburger.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileOpen = false;
    mobileMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      if (mobileOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileOpen) {
        closeMobileMenu();
        hamburger.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (mobileOpen &&
          !mobileMenu.contains(e.target) &&
          !hamburger.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

/* ============================================================
     PRODUCTS DROPDOWN
============================================================ */
  document.querySelectorAll('.has-arrow').forEach(function (link) {
    var dropdown = document.createElement('div');
    dropdown.className = 'nav-dropdown';
    dropdown.innerHTML =
      '<a href="#">Two For One Twister</a>' +
      '<a href="#">HDPE Coils</a>' +
      '<a href="#">Pressure Pipes</a>' +
      '<a href="#">Irrigation Pipes</a>' +
      '<a href="#">Conduit Pipes</a>';

    link.style.position = 'relative';
    link.parentElement.style.position = 'relative';
    link.parentElement.appendChild(dropdown);

    link.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = dropdown.classList.contains('is-open');
      document.querySelectorAll('.nav-dropdown').forEach(function (d) {
        d.classList.remove('is-open');
      });
      if (!isOpen) dropdown.classList.add('is-open');
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-arrow') && !e.target.closest('.nav-dropdown')) {
      document.querySelectorAll('.nav-dropdown').forEach(function (d) {
        d.classList.remove('is-open');
      });
    }
  });

})();