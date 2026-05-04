/* ═══════════════════════════════════════════════════════
   YMA-TECH — script.js
   Interactions : Navbar, Hamburger, Scroll Reveal,
                  Compteur stats, Back to top, Smooth nav
═══════════════════════════════════════════════════════ */

'use strict';

/* ───────────────────────────────────────
   1. NAVBAR — effet au scroll
─────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

function handleScroll() {
  const scrollY = window.scrollY;

  // Navbar fond foncé au scroll
  navbar.classList.toggle('scrolled', scrollY > 60);

  // Bouton retour en haut
  backToTop.classList.toggle('visible', scrollY > 400);

  // Active link selon la section visible
  updateActiveLink();
}

window.addEventListener('scroll', handleScroll, { passive: true });

/* ───────────────────────────────────────
   2. HAMBURGER MENU (mobile)
─────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  // Bloquer le scroll body si menu ouvert
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Fermer le menu mobile au clic sur un lien
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ───────────────────────────────────────
   3. NAV LINK ACTIF selon la section
─────────────────────────────────────── */
function updateActiveLink() {
  const sections = ['home', 'produits', 'contact'];
  const scrollMid = window.scrollY + window.innerHeight / 2;

  sections.forEach(id => {
    const el   = document.getElementById(id);
    const link = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (!el || !link) return;

    const top    = el.offsetTop;
    const bottom = top + el.offsetHeight;

    if (scrollMid >= top && scrollMid < bottom) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ───────────────────────────────────────
   4. SCROLL REVEAL
─────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Déclencher le compteur si c'est un stat-num
        entry.target.querySelectorAll('.stat-num[data-target]').forEach(animateCounter);
        // Ne pas re-observer après révélation
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// Observer tous les éléments .reveal
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ───────────────────────────────────────
   5. COMPTEUR ANIMÉ (stats)
─────────────────────────────────────── */
function animateCounter(el) {
  if (el.dataset.counted) return; // ne compter qu'une fois
  el.dataset.counted = 'true';

  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800; // ms
  const start    = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

// Observer les stat-cards pour les compteurs
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num[data-target]').forEach(animateCounter);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.stat-card').forEach(el => statObserver.observe(el));

/* ───────────────────────────────────────
   6. RETOUR EN HAUT
─────────────────────────────────────── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ───────────────────────────────────────
   7. SMOOTH SCROLL pour tous les ancres
─────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ───────────────────────────────────────
   8. FOOTER — Année dynamique
─────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ───────────────────────────────────────
   9. PARALLAX léger sur le hero
─────────────────────────────────────── */
const heroBg = document.querySelector('.hero-bg-pattern');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.2}px)`;
    }
  }, { passive: true });
}

/* ───────────────────────────────────────
   10. PRODUCT CARDS — keyboard focus
─────────────────────────────────────── */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Ici vous pouvez ouvrir une modale ou rediriger
      // Pour l'instant, un feedback visuel
      card.style.transform = 'translateY(-8px) scale(1.02)';
      setTimeout(() => { card.style.transform = ''; }, 200);
    }
  });
});

/* ───────────────────────────────────────
   11. INIT
─────────────────────────────────────── */
handleScroll();   // Appel initial pour l'état de base
