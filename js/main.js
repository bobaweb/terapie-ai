/* ===================================================
   Mihai Nae — Psihoterapeut Analitic
   Main JavaScript
   =================================================== */

(function () {
  'use strict';

  /* ---------- DOM refs ---------- */
  const header     = document.getElementById('header');
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.querySelectorAll('.nav__link');
  const faqItems   = document.querySelectorAll('.faq__item');
  const form       = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  /* ---------- Mobile nav overlay ---------- */
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  /* ---------- Header scroll ---------- */
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  function openMenu() {
    nav.classList.add('nav--open');
    hamburger.classList.add('hamburger--active');
    hamburger.setAttribute('aria-expanded', 'true');
    overlay.classList.add('nav-overlay--visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('nav--open');
    hamburger.classList.remove('hamburger--active');
    hamburger.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('nav-overlay--visible');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.contains('nav--open');
    isOpen ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---------- Fade-in on scroll (Intersection Observer) ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeEls.forEach(function (el) {
      el.classList.add('fade-in--visible');
    });
  }

  /* ---------- FAQ accordion ---------- */
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq__question');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('faq__item--open');

      // Close all
      faqItems.forEach(function (other) {
        other.classList.remove('faq__item--open');
        other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('faq__item--open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Contact form (basic client-side validation + UI) ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = form.querySelector('#name');
    var email   = form.querySelector('#email');
    var message = form.querySelector('#message');

    // Reset
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';

    // Validate
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      formStatus.textContent = 'Te rog completează toate câmpurile obligatorii.';
      formStatus.className = 'form-status form-status--error';
      formStatus.style.display = 'block';
      return;
    }

    if (!isValidEmail(email.value.trim())) {
      formStatus.textContent = 'Te rog introdu o adresă de email validă.';
      formStatus.className = 'form-status form-status--error';
      formStatus.style.display = 'block';
      return;
    }

    // Simulate success (no backend)
    formStatus.textContent = 'Mulțumesc! Mesajul tău a fost trimis. Te voi contacta în cel mai scurt timp.';
    formStatus.className = 'form-status form-status--success';
    formStatus.style.display = 'block';
    form.reset();
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

})();