/**
 * script.js — General Page Interactions
 * Gushwork Assignment — Mangalam HDPE Pipes
 */

(function () {
  "use strict";

/* ============================================================
     SMOOTH SCROLL
============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navbarH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--navbar-h"), 10) || 72;
      const stickyH = document.body.classList.contains("sticky-active")
        ? parseInt(getComputedStyle(document.documentElement).getPropertyValue("--sticky-h"), 10) || 56
        : 0;
      const offset = navbarH + stickyH + 16;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    });
  });

/* ============================================================
     FADE-IN ON SCROLL
============================================================ */
  const animateSelectors = [
    ".cert-badges", ".product__title", ".product__features",
    ".price-card", ".product__actions", ".trusted__logos", ".trust-logo",
  ];
  const animateEls = document.querySelectorAll(animateSelectors.join(", "));
  animateEls.forEach(function (el) { el.classList.add("fade-in"); });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    animateEls.forEach(function (el) { observer.observe(el); });
  } else {
    animateEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  const style = document.createElement("style");
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(16px); transition: opacity 0.55s cubic-bezier(0.4,0,0.2,1), transform 0.55s cubic-bezier(0.4,0,0.2,1); }
    .fade-in.is-visible { opacity: 1; transform: translateY(0); }
    .cert-badges.fade-in .cert-badge:nth-child(1) { transition-delay: 0.05s; }
    .cert-badges.fade-in .cert-badge:nth-child(2) { transition-delay: 0.10s; }
    .cert-badges.fade-in .cert-badge:nth-child(3) { transition-delay: 0.15s; }
    .trust-logo:nth-child(1) { transition-delay: 0.05s; }
    .trust-logo:nth-child(2) { transition-delay: 0.10s; }
    .trust-logo:nth-child(3) { transition-delay: 0.15s; }
    .trust-logo:nth-child(4) { transition-delay: 0.20s; }
    .trust-logo:nth-child(5) { transition-delay: 0.25s; }
    .trust-logo:nth-child(6) { transition-delay: 0.30s; }
  `;
  document.head.appendChild(style);

/* ============================================================
     ACTIVE NAV LINK HIGHLIGHT
============================================================ */
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".navbar__nav a, .sticky-nav a");

  function highlightNav() {
    const scrollY = window.scrollY + window.innerHeight * 0.4;
    let currentId = "";
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollY) currentId = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
    });
  }

  const navStyle = document.createElement("style");
  navStyle.textContent = `
    .navbar__nav a.is-active, .sticky-nav a.is-active { color: var(--clr-primary) !important; }
    .navbar__nav a.is-active::after { width: 100% !important; }
  `;
  document.head.appendChild(navStyle);
  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();

/* ============================================================
     PRINT SUPPORT
============================================================ */
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll(".fade-in").forEach(function (el) { el.classList.add("is-visible"); });
  });

/* ============================================================
     FAQ ACCORDION
============================================================ */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    const answer = item.querySelector(".faq-answer");
    if (!answer) return;
    answer.style.display = item.classList.contains("faq-item--open") ? "block" : "none";
  });

  document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("faq-item--open");

      document.querySelectorAll(".faq-item").forEach(function (el) {
        el.classList.remove("faq-item--open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        const ans = el.querySelector(".faq-answer");
        if (ans) ans.style.display = "none";
      });

      if (!isOpen) {
        item.classList.add("faq-item--open");
        trigger.setAttribute("aria-expanded", "true");
        answer.style.display = "block";
      }
    });
  });

/* ============================================================
     APPLICATIONS SCROLLER
============================================================ */
  (function () {
    const track   = document.getElementById('appTrack');
    const prevBtn = document.getElementById('appPrev');
    const nextBtn = document.getElementById('appNext');
    const wrap    = document.querySelector('.applications__track-wrap');
    const section = document.querySelector('.applications');
    if (!track || !prevBtn || !nextBtn || !wrap) return;

    const card = track.querySelector('.app-card');
    let pos = 0;

    function getGap()  { return parseInt(window.getComputedStyle(track).columnGap) || 24; }
    function getCardW(){ return card ? card.offsetWidth : 350; }
    function getMax()  { return track.scrollWidth - (section ? section.offsetWidth : wrap.offsetWidth); }

    function slideTo(newPos) {
      const max = getMax();
      pos = Math.max(-Math.max(0, max), Math.min(0, newPos));
      track.style.transform = 'translateX(' + pos + 'px)';
      prevBtn.disabled = pos >= 0;
      nextBtn.disabled = max <= 0 || pos <= -max;
      prevBtn.style.opacity = prevBtn.disabled ? '0.4' : '1';
      nextBtn.style.opacity = nextBtn.disabled ? '0.4' : '1';
    }

    nextBtn.addEventListener('click', function () { slideTo(pos - (getCardW() + getGap())); });
    prevBtn.addEventListener('click', function () { slideTo(pos + (getCardW() + getGap())); });

    let isDragging = false, startX = 0, startPos = 0;
    wrap.addEventListener('mousedown', function (e) { isDragging = true; startX = e.clientX; startPos = pos; wrap.classList.add('is-dragging'); track.style.transition = 'none'; });
    document.addEventListener('mousemove', function (e) { if (!isDragging) return; slideTo(startPos + (e.clientX - startX)); });
    document.addEventListener('mouseup', function () { if (!isDragging) return; isDragging = false; wrap.classList.remove('is-dragging'); track.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)'; });
    wrap.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; startPos = pos; track.style.transition = 'none'; }, { passive: true });
    wrap.addEventListener('touchmove',  function (e) { slideTo(startPos + (e.touches[0].clientX - startX)); }, { passive: true });
    wrap.addEventListener('touchend',   function ()  { track.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)'; }, { passive: true });
    window.addEventListener('resize', function () { slideTo(pos); }, { passive: true });
    setTimeout(function () { slideTo(0); }, 100);
  })();

/* ============================================================
     TESTIMONIALS — Infinite scroll clone
============================================================ */
  (function () {
    const track = document.getElementById("testimonialsTrack");
    if (!track) return;
    track.innerHTML += track.innerHTML;
  })();

/* ============================================================
     MANUFACTURING PROCESS — Tab switcher + mobile nav
============================================================ */
  (function () {
    var tabs        = Array.from(document.querySelectorAll('.process__tab'));
    var panels      = Array.from(document.querySelectorAll('.process__panel'));
    var mobileBadge = document.getElementById('processMobileBadge');
    var mobilePrev  = document.getElementById('processMobilePrev');
    var mobileNext  = document.getElementById('processMobileNext');
    var stepNames   = ['Raw Material','Extrusion','Cooling','Sizing','Quality Control','Marking','Cutting','Packaging'];

    if (!tabs.length) return;

    var currentStep = 0;

    function updateMobileBadge(step) {
      if (mobileBadge) {
        mobileBadge.textContent = 'Step ' + (step + 1) + '/' + tabs.length + ': ' + stepNames[step];
      }
      if (mobilePrev) { mobilePrev.disabled = step === 0; mobilePrev.style.opacity = step === 0 ? '0.4' : '1'; }
      if (mobileNext) { mobileNext.disabled = step === tabs.length - 1; mobileNext.style.opacity = step === tabs.length - 1 ? '0.4' : '1'; }
    }

    function goToStep(step) {
      step = Math.max(0, Math.min(tabs.length - 1, step));
      currentStep = step;
    
      tabs.forEach(function (t, i) {
        t.classList.toggle('process__tab--active', i === step);
        t.setAttribute('aria-selected', i === step ? 'true' : 'false');
      });
    
      panels.forEach(function (p, i) {
        p.classList.toggle('process__panel--active', i === step);
      });
    
      tabs[step].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      updateMobileBadge(step);
    }

    /* Desktop tab clicks */
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { goToStep(i); });
    });

    /* Desktop image arrows */
    document.querySelectorAll('.process__img-arrow--prev').forEach(function (btn) {
      btn.addEventListener('click', function () { goToStep(currentStep - 1); });
    });
    document.querySelectorAll('.process__img-arrow--next').forEach(function (btn) {
      btn.addEventListener('click', function () { goToStep(currentStep + 1); });
    });

    /* Mobile footer prev/next */
    if (mobilePrev) mobilePrev.addEventListener('click', function () { goToStep(currentStep - 1); });
    if (mobileNext) mobileNext.addEventListener('click', function () { goToStep(currentStep + 1); });

    goToStep(0);
    if (mobileNext) mobileNext.classList.add('is-active');
  })();

/* ============================================================
     CATALOGUE MODAL
============================================================ */
  (function () {
    var overlay  = document.getElementById('catalogueModal');
    var closeBtn = document.getElementById('modalClose');
    if (!overlay) return;

    function openModal()  { overlay.classList.add('is-open');    document.body.style.overflow = 'hidden'; }
    function closeModal() { overlay.classList.remove('is-open'); document.body.style.overflow = ''; }

    document.querySelectorAll('.btn--specs, .resource-row__btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
    });

    var catalogueBtn = document.querySelector('.catalogue-card__form .btn--primary');
    if (catalogueBtn) catalogueBtn.addEventListener('click', function (e) { e.preventDefault(); openModal(); });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal(); });
  })();

/* ============================================================
     CALLBACK MODAL
============================================================ */
  (function () {
    var overlay  = document.getElementById('callbackModal');
    var closeBtn = document.getElementById('callbackClose');
    if (!overlay) return;

    function openModal()  { overlay.classList.add('is-open');    document.body.style.overflow = 'hidden'; }
    function closeModal() { overlay.classList.remove('is-open'); document.body.style.overflow = ''; }

    document.querySelectorAll('.sticky-bar__actions .btn, .product__actions_quote').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal(); });
  })();

})();