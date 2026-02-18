/**
 * main.js — Mohamed Shaheen Portfolio
 * Features:
 *  - Sticky navbar with scroll detection
 *  - Mobile hamburger menu
 *  - Active nav link highlighting based on scroll position
 *  - Intersection Observer reveal animations
 *  - Language bar animations
 *  - Contact form simulation
 *  - Footer year auto-update
 */

/* ============================================================
   1. NAVBAR — scroll + hamburger
   ============================================================ */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const navItems  = navLinks.querySelectorAll('a');

// Sticky style on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// Hamburger toggle
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

/* ============================================================
   2. ACTIVE NAV LINK — highlight section in viewport
   ============================================================ */
const sections = document.querySelectorAll('section[id], footer[id]');

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => activeSectionObserver.observe(section));

/* ============================================================
   3. REVEAL ANIMATIONS — Intersection Observer
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling cards by index within their parent grid
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.min(idx * 80, 400)}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   4. LANGUAGE BARS — animate fill on scroll into view
   ============================================================ */
const langFills = document.querySelectorAll('.lang-fill');

const langObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetWidth = fill.getAttribute('data-width') + '%';
        // Small delay so the card reveal animation completes first
        setTimeout(() => { fill.style.width = targetWidth; }, 300);
        langObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

langFills.forEach(fill => langObserver.observe(fill));

/* ============================================================
   5. HERO — subtle parallax on scroll
   ============================================================ */
const heroSection = document.getElementById('hero');

window.addEventListener('scroll', () => {
  if (!heroSection) return;
  const scrolled = window.scrollY;
  // Move hero text upward slightly as the user scrolls
  const heroText = heroSection.querySelector('.hero-text');
  if (heroText) {
    heroText.style.transform = `translateY(${scrolled * 0.15}px)`;
    heroText.style.opacity = 1 - scrolled / 500;
  }
}, { passive: true });

/* ============================================================
   6. CONTACT FORM — client-side simulation
   ============================================================ */
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('form-submit');
const formNote   = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      formNote.style.color = '#ff6b6b';
      formNote.textContent = 'Please fill in all fields.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formNote.style.color = '#ff6b6b';
      formNote.textContent = 'Please enter a valid email address.';
      return;
    }

    // Simulate sending
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    formNote.style.color = 'var(--gray)';
    formNote.textContent = '';

    setTimeout(() => {
      submitBtn.textContent = 'Sent ✓';
      formNote.style.color = 'var(--teal)';
      formNote.textContent = `Thanks, ${name}! I'll get back to you soon.`;
      form.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        formNote.textContent = '';
      }, 5000);
    }, 1200);
  });
}

/* ============================================================
   7. FOOTER — dynamic year
   ============================================================ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   8. SMOOTH SCROLL POLYFILL (safety net for older browsers)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   9. PROJECT CARDS — tilt on mouse move (desktop only)
   ============================================================ */
if (window.matchMedia('(hover: hover)').matches) {
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) *  6;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
