/* ============================================================
   Mobile Wedding Invitation — main.js
============================================================ */

'use strict';

/* ─── Scroll Fade Animations ─────────────────────────────── */
(function initFadeObserver() {
  const fadeEls = document.querySelectorAll('.fade-up');
  if (!fadeEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach((el) => observer.observe(el));
})();


/* ─── Hero Scroll Indicator ──────────────────────────────── */
(function initScrollIndicator() {
  const btn = document.querySelector('.hero__scroll');
  if (!btn) return;

  // Reveal after hero entrance animation completes
  setTimeout(() => {
    btn.classList.remove('hero__scroll--hidden');
    btn.classList.add('active');
  }, 1800);

  btn.addEventListener('click', () => {
    const target = document.querySelector('.invite');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
})();


/* ─── Gallery Lightbox ───────────────────────────────────── */
(function initLightbox() {
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const counter     = document.getElementById('lightbox-counter');
  const closeBtn    = lightbox?.querySelector('.lightbox__close');
  const prevBtn     = lightbox?.querySelector('.lightbox__nav--prev');
  const nextBtn     = lightbox?.querySelector('.lightbox__nav--next');
  const items       = document.querySelectorAll('.gallery__item');

  if (!lightbox || !items.length) return;

  // Match the CSS gradient classes so lightbox mirrors gallery
  const gradients = [
    'linear-gradient(145deg, #B5C9AB, #8FA882)',
    'linear-gradient(145deg, #CCDCC4, #A8BFA0)',
    'linear-gradient(145deg, #8FA882, #799671)',
    'linear-gradient(145deg, #A0B898, #8FA882)',
    'linear-gradient(145deg, #C5D5BC, #B0C4A7)',
    'linear-gradient(145deg, #799671, #8FA882)',
  ];

  let current = 0;
  const total = gradients.length;

  function updateDisplay() {
    lightboxImg.style.background = gradients[current];
    if (counter) counter.textContent = `${current + 1} / ${total}`;
  }

  function open(index) {
    current = index;
    updateDisplay();
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function close() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
    // Return focus to the item that opened it
    items[current]?.focus();
  }

  function prev() {
    current = (current - 1 + total) % total;
    updateDisplay();
  }

  function next() {
    current = (current + 1) % total;
    updateDisplay();
  }

  // Open on click / keyboard
  items.forEach((item) => {
    item.addEventListener('click', () => open(parseInt(item.dataset.index, 10)));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(parseInt(item.dataset.index, 10));
      }
    });
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', prev);
  nextBtn?.addEventListener('click', next);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   prev();
    if (e.key === 'ArrowRight')  next();
  });

  // Touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });
})();


/* ─── Toast Notification ─────────────────────────────────── */
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}


/* ─── Copy to Clipboard ──────────────────────────────────── */
(function initCopy() {
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers / HTTP
      const el = Object.assign(document.createElement('textarea'), {
        value: text,
        style: 'position:fixed;opacity:0;pointer-events:none',
      });
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    showToast('복사되었습니다');
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy));
  });
})();


/* ─── Gift Accordion ─────────────────────────────────────── */
(function initAccordion() {
  const toggles = document.querySelectorAll('.gift__toggle');

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const targetId = toggle.dataset.target;
      const panel    = document.getElementById(targetId);
      if (!panel) return;

      const isOpen = panel.classList.contains('open');

      // Close all panels
      document.querySelectorAll('.gift__panel').forEach((p) => p.classList.remove('open'));
      document.querySelectorAll('.gift__toggle').forEach((t) => t.setAttribute('aria-expanded', 'false'));

      // Toggle clicked panel
      if (!isOpen) {
        panel.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
