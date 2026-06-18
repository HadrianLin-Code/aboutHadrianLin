/* ============================================
   NAVIGATION — scroll state + active links
   ============================================ */
const nav = document.getElementById('nav');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  // Scrolled class for nav background
  nav.classList.toggle('scrolled', window.scrollY > 40);

  // Active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ============================================
   MOBILE MENU
   ============================================ */
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let menuOpen = false;

function toggleMenu(open) {
  menuOpen = open;
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  const spans = menuToggle.querySelectorAll('span');
  if (open) {
    spans[0].style.cssText = 'transform: translateY(6.5px) rotate(45deg)';
    spans[1].style.cssText = 'opacity: 0; transform: scaleX(0)';
    spans[2].style.cssText = 'transform: translateY(-6.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
}

menuToggle.addEventListener('click', () => toggleMenu(!menuOpen));

mobileLinks.forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

/* ============================================
   TYPED TEXT EFFECT
   ============================================ */
const phrases = [
  'Scriptwriter & Copywriter',
  'YouTube Script Specialist',
  'English · Indonesian · Mandarin',
  'Psychology & Self-Improvement',
];

const typedEl = document.getElementById('typed');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer;

function type() {
  const current = phrases[phraseIndex];
  const displayed = isDeleting
    ? current.substring(0, charIndex - 1)
    : current.substring(0, charIndex + 1);

  typedEl.textContent = displayed;
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

  let delay = isDeleting ? 45 : 80;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  typingTimer = setTimeout(type, delay);
}

if (typedEl) type();

/* ============================================
   SCROLL REVEAL
   ============================================ */
const revealEls = document.querySelectorAll(
  '.section-header, .about-grid > *, .service-card, .project-card, .contact-grid > *'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger children within grids
  const parent = el.parentElement;
  if (parent) {
    const siblings = [...parent.children].filter(c => c.classList.contains('reveal'));
    const idx = siblings.indexOf(el);
    if (idx > 0 && idx < 4) {
      el.classList.add(`reveal-delay-${idx}`);
    }
  }
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => observer.observe(el));

/* ============================================
   CONTACT FORM
   ============================================ */
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

if (form) form.addEventListener('submit', e => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  status.textContent = '';

  // Simulate submission (wire up a real backend / Formspree / EmailJS here)
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    status.textContent = 'Message sent — I\'ll be in touch soon.';
    form.reset();
    setTimeout(() => { status.textContent = ''; }, 5000);
  }, 1200);
});

/* ============================================
   SMOOTH ANCHOR SCROLLING (offset for fixed nav)
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
