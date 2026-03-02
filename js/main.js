/**
 * Ad Story — main.js
 * Advertising & Printing Company UAE
 * Handles: Navbar, Mobile Menu, Reveal, Portfolio Filter,
 *          Lightbox, Contact Form, Floating Bot tooltip
 */

'use strict';

/* ── Navbar scroll ────────────────────────────────── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile Hamburger ─────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();

/* ── IntersectionObserver: reveal ─────────────────── */
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = entry.target.parentElement
        ? Array.from(entry.target.parentElement.children).filter(e => e.classList.contains('reveal'))
        : [];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), Math.min(idx * 75, 360));
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  items.forEach(el => obs.observe(el));
})();

/* ── Portfolio Filter & Lightbox ──────────────────── */
(function () {
  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        portfolioItems.forEach(item => {
          const cat = item.dataset.category;
          const show = filter === 'all' || cat === filter;
          item.style.transition = 'opacity .3s ease, transform .3s ease';
          if (show) {
            item.style.display = '';
            setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => { item.style.display = 'none'; }, 310);
          }
        });
      });
    });
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightbox-content');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && portfolioItems.length) {
    portfolioItems.forEach(item => {
      item.addEventListener('click', () => {
        if (!lightboxContent) return;
        // Clone the p-tile for lightbox display
        const tile = item.querySelector('.p-tile');
        if (tile) {
          lightboxContent.innerHTML = '';
          const clone = tile.cloneNode(true);
          clone.style.height = '100%';
          clone.style.background = 'linear-gradient(135deg, #EDE5FF 0%, #ddd8ff 100%)';
          lightboxContent.appendChild(clone);
        }
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }
})();

/* ── Load More (Portfolio) ────────────────────────── */
(function () {
  const btn = document.getElementById('load-more-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'All Projects Loaded ✓';
    btn.disabled = true;
    btn.style.opacity = '0.5';
  });
})();

/* ── Contact Form (Firebase-ready) ────────────────── */
(function () {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const btnLabel = document.getElementById('btn-label');
  const successMsg = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    if (submitBtn) { submitBtn.disabled = true; }
    if (btnLabel) btnLabel.textContent = 'Sending…';

    // ── Firebase Firestore integration (uncomment & configure) ──
    // import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.x.x/firebase-app.js';
    // import { getFirestore, collection, addDoc, serverTimestamp }
    //   from 'https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore.js';
    // const firebaseConfig = { /* your config here */ };
    // const app = initializeApp(firebaseConfig);
    // const db  = getFirestore(app);
    // try {
    //   await addDoc(collection(db, 'enquiries'), {
    //     name:    form.name?.value.trim(),
    //     phone:   form.phone?.value.trim(),
    //     email:   form.email?.value.trim(),
    //     service: form.service?.value,
    //     message: form.message?.value.trim(),
    //     created: serverTimestamp(),
    //   });
    // } catch (err) { console.error(err); }

    // Simulate network delay (remove when Firebase is connected)
    await new Promise(r => setTimeout(r, 1000));

    form.reset();
    if (successMsg) successMsg.classList.add('show');
    if (submitBtn) submitBtn.disabled = false;
    if (btnLabel) btnLabel.textContent = 'Send Enquiry';

    setTimeout(() => { if (successMsg) successMsg.classList.remove('show'); }, 6000);
  });
})();

/* ── Floating Bot tooltip hint (mobile) ───────────── */
(function () {
  const tooltip = document.querySelector('.float-tooltip');
  if (!tooltip) return;
  setTimeout(() => {
    tooltip.style.transition = 'opacity .3s ease, transform .3s ease';
    tooltip.style.opacity = '1';
    tooltip.style.transform = 'translateX(0)';
    setTimeout(() => {
      tooltip.style.opacity = '';
      tooltip.style.transform = '';
    }, 3000);
  }, 3500);
})();

/* ── Smooth Scroll anchor links ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
