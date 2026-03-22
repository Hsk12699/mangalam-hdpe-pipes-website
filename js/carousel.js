/**
 * carousel.js — Product Image Carousel with Zoom Preview
 * Gushwork Assignment — Mangalam HDPE Pipes
 *
 * Features:
 *  1. Prev / Next arrow navigation (wraps around).
 *  2. Thumbnail strip — clicking a thumb loads that image.
 *  3. Active thumbnail state tracks current slide.
 *  4. Zoom on hover — a lens box follows the cursor over
 *     the main image and a magnified preview appears to
 *     the right of the image (desktop only).
 *  5. Smooth image cross-fade on slide change.
 *  6. Keyboard accessible (arrow keys navigate slides).
 *  7. Touch / swipe support for mobile.
*/

(function () {
    'use strict';
  
    /* ---- Element references ---- */
    const mainImgEl       = document.getElementById('mainImg');
    const imgFallback     = document.getElementById('imgFallback');
    const mainImgWrap     = document.getElementById('mainImgWrap');
    const zoomLens        = document.getElementById('zoomLens');
    const zoomPreview     = document.getElementById('zoomPreview');
    const zoomPreviewInner = document.getElementById('zoomPreviewInner');
    const prevBtn         = document.getElementById('carouselPrev');
    const nextBtn         = document.getElementById('carouselNext');
    const thumbsContainer = document.getElementById('carouselThumbs');
    const thumbBtns       = thumbsContainer ? thumbsContainer.querySelectorAll('.thumb') : [];
  
    if (!mainImgEl && !imgFallback) return;
  
    /* ---- Slide data ---- */
    /* Update these paths once real images are added to assets/images/ */
    const slides = [
      { src: 'assets/images/carousel/pipe-1.jpg', alt: 'HDPE pipe installation — workers on site' },
      { src: 'assets/images/carousel/pipe-2.jpg', alt: 'HDPE coil product close-up'               },
      { src: 'assets/images/carousel/pipe-3.jpg', alt: 'Pipe laying in trench'                    },
      { src: 'assets/images/carousel/pipe-4.jpg', alt: 'Pipe coupling detail'                     },
      { src: 'assets/images/carousel/pipe-5.jpg', alt: 'Industrial pipe storage yard'             },
      { src: 'assets/images/carousel/pipe-6.jpg', alt: 'Quality inspection process'               },
    ];
  
    let currentIndex = 0;
  
/* ============================================================
     SLIDE NAVIGATION
============================================================ */
  
    /**
     * goToSlide — Load a slide by index.
     * Adds a brief opacity transition for a smooth cross-fade.
     */
    function goToSlide(index) {
      /* Wrap around */
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
  
      currentIndex = index;
      const slide = slides[currentIndex];
  
      if (mainImgEl) {
        /* Fade out */
        mainImgEl.style.opacity = '0';
        mainImgEl.style.transform = 'scale(1.03)';
  
        setTimeout(function () {
          mainImgEl.src = slide.src;
          mainImgEl.alt = slide.alt;
  
          /* Show fallback if image fails */
          mainImgEl.onerror = function () {
            mainImgEl.style.display = 'none';
            if (imgFallback) imgFallback.style.display = 'flex';
          };
          mainImgEl.onload = function () {
            mainImgEl.style.opacity = '1';
            mainImgEl.style.transform = 'scale(1)';
            mainImgEl.style.display = 'block';
            if (imgFallback) imgFallback.style.display = 'none';
            /* Reset zoom background so it reflects the new image */
            updateZoomSource();
          };
        }, 120);
      }
  
      /* Update thumbnail active state */
      updateActiveThumbnail(currentIndex);
    }
  
    function updateActiveThumbnail(index) {
      thumbBtns.forEach(function (btn, i) {
        const isActive = i === index;
        btn.classList.toggle('thumb--active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
  
      /* Scroll the active thumbnail into view */
      if (thumbBtns[index]) {
        thumbBtns[index].scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    }
  
    /* ---- Arrow button listeners ---- */
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }
  
    /* ---- Thumbnail click listeners ---- */
    thumbBtns.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        goToSlide(i);
      });
    });
  
    /* ---- Keyboard navigation (when carousel region is focused) ---- */
    document.addEventListener('keydown', function (e) {
      if (document.activeElement &&
          (prevBtn.contains(document.activeElement) ||
           nextBtn.contains(document.activeElement) ||
           thumbsContainer.contains(document.activeElement) ||
           mainImgWrap.contains(document.activeElement))) {
        if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); goToSlide(currentIndex - 1); }
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown')  { e.preventDefault(); goToSlide(currentIndex + 1); }
      }
    });
  
/* ============================================================
     TOUCH / SWIPE SUPPORT
============================================================ */
    let touchStartX = 0;
    let touchStartY = 0;
  
    if (mainImgWrap) {
      mainImgWrap.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }, { passive: true });
  
      mainImgWrap.addEventListener('touchend', function (e) {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
  
        /* Only treat as horizontal swipe if wider than taller */
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
          if (dx < 0) {
            goToSlide(currentIndex + 1); /* swipe left → next */
          } else {
            goToSlide(currentIndex - 1); /* swipe right → prev */
          }
        }
      }, { passive: true });
    }
  
/* ============================================================
     ZOOM FUNCTIONALITY
     Desktop-only: a lens follows the cursor on the main image,
     and a zoomed panel appears to the right showing the
     magnified area.

     Implementation:
      - Lens box: a visible square overlaid on the image.
      - Preview panel: shows the same image but 3× larger,
        with background-position adjusted so the correct
        area shows under the cursor.
============================================================ */
    const ZOOM_LEVEL = 3; /* magnification factor */
  
    /** Update the zoom preview's background to match current main image */
    function updateZoomSource() {
      if (!zoomPreviewInner || !mainImgEl) return;
      zoomPreviewInner.style.backgroundImage = 'url(' + mainImgEl.src + ')';
    }
  
    /**
     * positionZoom — called on mousemove over the image.
     * Calculates lens position & preview background-position.
    */
    function positionZoom(e) {
      if (!mainImgEl || !mainImgWrap || !zoomLens || !zoomPreviewInner) return;
  
      const rect      = mainImgWrap.getBoundingClientRect();
      const lensW     = zoomLens.offsetWidth;
      const lensH     = zoomLens.offsetHeight;
      const previewW  = zoomPreview.offsetWidth;
      const previewH  = zoomPreview.offsetHeight;
  
      /* Cursor position relative to the image wrap */
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;
  
      /* Clamp lens so it stays fully inside the image */
      let lensX = x - lensW / 2;
      let lensY = y - lensH / 2;
      lensX = Math.max(0, Math.min(lensX, rect.width  - lensW));
      lensY = Math.max(0, Math.min(lensY, rect.height - lensH));
  
      /* Position the lens overlay */
      zoomLens.style.left = lensX + 'px';
      zoomLens.style.top  = lensY + 'px';
  
      /* Calculate the ratio of full image to preview */
      const bgW = rect.width  * ZOOM_LEVEL;
      const bgH = rect.height * ZOOM_LEVEL;
  
      /* Background-position: the lens top-left corner, scaled to full-size */
      const bgX = -(lensX * ZOOM_LEVEL);
      const bgY = -(lensY * ZOOM_LEVEL);
  
      zoomPreviewInner.style.backgroundSize     = bgW + 'px ' + bgH + 'px';
      zoomPreviewInner.style.backgroundPosition = bgX + 'px ' + bgY + 'px';
      zoomPreviewInner.style.backgroundRepeat   = 'no-repeat';
    }
  
    /* Show zoom UI on mouseenter */
    function showZoom() {
      if (window.innerWidth < 768) return;
      updateZoomSource();
      zoomLens.style.display    = 'block';
      zoomPreview.style.display = 'block';
      positionZoomPanel();
    }
    
    function positionZoomPanel() {
      var rect     = mainImgWrap.getBoundingClientRect();
      var previewW = 380;
      var previewH = 380;
    
      /* Place to the right of the image, vertically centered */
      var left = rect.right + 16;
      var top  = rect.top + (rect.height / 2) - (previewH / 2);
    
      /* Clamp within viewport */
      top  = Math.max(8, Math.min(top, window.innerHeight - previewH - 8));
      left = Math.max(8, Math.min(left, window.innerWidth  - previewW - 8));
    
      zoomPreview.style.position = 'fixed';
      zoomPreview.style.left     = left + 'px';
      zoomPreview.style.top      = top  + 'px';
      zoomPreview.style.width    = previewW + 'px';
      zoomPreview.style.height   = previewH + 'px';
      zoomPreview.style.zIndex   = '9999';
    }
    
    function positionZoom(e) {
      if (!mainImgEl || !mainImgWrap || !zoomLens || !zoomPreviewInner) return;
    
      var rect     = mainImgWrap.getBoundingClientRect();
      var lensW    = zoomLens.offsetWidth;
      var lensH    = zoomLens.offsetHeight;
    
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
    
      var lensX = x - lensW / 2;
      var lensY = y - lensH / 2;
      lensX = Math.max(0, Math.min(lensX, rect.width  - lensW));
      lensY = Math.max(0, Math.min(lensY, rect.height - lensH));
    
      zoomLens.style.left = lensX + 'px';
      zoomLens.style.top  = lensY + 'px';
    
      var bgW = rect.width  * ZOOM_LEVEL;
      var bgH = rect.height * ZOOM_LEVEL;
      var bgX = -(lensX * ZOOM_LEVEL);
      var bgY = -(lensY * ZOOM_LEVEL);
    
      zoomPreviewInner.style.backgroundSize     = bgW + 'px ' + bgH + 'px';
      zoomPreviewInner.style.backgroundPosition = bgX + 'px ' + bgY + 'px';
      zoomPreviewInner.style.backgroundRepeat   = 'no-repeat';
    }
  
    /* Hide zoom UI on mouseleave */
    function hideZoom() {
      if (zoomLens)    zoomLens.style.display    = 'none';
      if (zoomPreview) zoomPreview.style.display = 'none';
    }
  
    if (mainImgWrap) {
      mainImgWrap.addEventListener('mouseenter', showZoom);
      mainImgWrap.addEventListener('mouseleave', hideZoom);
      mainImgWrap.addEventListener('mousemove',  positionZoom);
    }
  
    /* Make sure preview img source is set on initial load */
    if (mainImgEl) {
      mainImgEl.addEventListener('load', updateZoomSource);
      /* Initialise in case image is already cached */
      if (mainImgEl.complete) updateZoomSource();
    }
  
    /* Initialise with smooth opacity support */
    if (mainImgEl) {
      mainImgEl.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
    }
  
    /* Expose for potential external use */
    window.carousel = { goToSlide: goToSlide };
  
  })();