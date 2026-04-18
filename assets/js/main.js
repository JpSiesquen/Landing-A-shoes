/**
 * A·SHOES — Main JavaScript
 * Scroll reveals · Header · Form · Micro-interactions
 */

(function () {
  'use strict';

  /* ─── 1. Header scroll behavior ─── */
  const header = document.getElementById('site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const closeMobileNav = () => {
    if (!navToggle || !mobileNav) return;
    header.classList.remove('menu-open');
    document.body.classList.remove('no-scroll');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegacion');
    mobileNav.setAttribute('aria-hidden', 'true');
  };

  const openMobileNav = () => {
    if (!navToggle || !mobileNav) return;
    header.classList.add('menu-open');
    document.body.classList.add('no-scroll');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Cerrar menu de navegacion');
    mobileNav.setAttribute('aria-hidden', 'false');
  };

  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      if (header.classList.contains('menu-open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 520) {
        closeMobileNav();
      }
    });
  }

  /* ─── 2. Intersection Observer — scroll reveal ─── */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show everything
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ─── 3. Smooth anchor scrolling ─── */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      closeMobileNav();
      const headerH = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─── 4. Contact form — elegant feedback ─── */
  const form = document.querySelector('.contacto-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-btn');
      const originalContent = btn.innerHTML;

      // Animate to "sent" state
      btn.style.pointerEvents = 'none';
      btn.innerHTML = `
        <span>Mensaje enviado</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 8l4 4 8-8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
      btn.style.background = 'var(--gold)';
      btn.style.borderColor = 'var(--gold)';

      // Reset after 3.5s
      setTimeout(() => {
        form.reset();
        btn.innerHTML = originalContent;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.style.pointerEvents = '';
      }, 3500);
    });
  }

  /* ─── 5. Subtle parallax on hero image ─── */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const scrollY = window.scrollY;
        const heroH = document.querySelector('.hero').offsetHeight;
        if (scrollY < heroH) {
          const offset = scrollY * 0.35;
          heroImg.style.transform = `translateY(${offset}px) scale(1.06)`;
        }
      },
      { passive: true }
    );
  }

  /* ─── 6. Gallery image stagger on hover ─── */
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      galleryItems.forEach((other) => {
        if (other !== item) {
          other.style.opacity = '0.65';
          other.style.transition = 'opacity 400ms ease';
        }
      });
    });
    item.addEventListener('mouseleave', () => {
      galleryItems.forEach((other) => {
        other.style.opacity = '';
      });
    });
  });

  /* ─── 7. Product card cursor label ─── */
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      card.style.cursor = 'pointer';
    });
  });

  /* ─── 8. Nav active state based on scroll position ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('a[href^="#"]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY + header.offsetHeight + 60;
    let current = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionH = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionH) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('nav-active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('nav-active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
