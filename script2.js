/* ══════════════════════════════════════════
   Institute of Digital Risk — IDR
   script.js
══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────
     SCROLL REVEAL ANIMATION
     Uses IntersectionObserver to fade-in
     elements with the .reveal class
  ────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  /* ──────────────────────────────────────
     STAGGERED CHILD REVEAL DELAYS
     Adds sequential animation delay to
     cards and list items inside grids
  ────────────────────────────────────── */
  const staggerContainers = document.querySelectorAll(
    '.services-grid, .about-visual, .audience-list'
  );

  staggerContainers.forEach(parent => {
    const children = parent.querySelectorAll(
      '.reveal, .service-card, .about-card, .audience-item'
    );
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 80}ms`;
    });
  });

  /* ──────────────────────────────────────
     HAMBURGER / MOBILE MENU TOGGLE
  ────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ──────────────────────────────────────
     NAV SCROLL EFFECT
     Darkens the navbar background on scroll
  ────────────────────────────────────── */
  const navEl = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (!navEl) return;
    navEl.style.background = window.scrollY > 40
      ? 'rgba(10,10,10,0.97)'
      : 'rgba(10,10,10,0.88)';
  });

  /* ──────────────────────────────────────
     CONTACT FORM SUBMISSION
     Shows a success state on submit
  ────────────────────────────────────── */
  const formSubmitBtn = document.querySelector('.form-submit');

  if (formSubmitBtn) {
    formSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      // Basic validation
      const fname   = document.getElementById('fname');
      const email   = document.getElementById('email');
      const interest = document.getElementById('interest');

      if (!fname || !fname.value.trim()) {
        fname && fname.focus();
        return;
      }
      if (!email || !email.value.trim() || !email.value.includes('@')) {
        email && email.focus();
        return;
      }

      // Success state
      formSubmitBtn.textContent = '✓ Submitted — We\'ll be in touch!';
      formSubmitBtn.style.background = '#2A7A2A';
      formSubmitBtn.disabled = true;
    });
  }

});