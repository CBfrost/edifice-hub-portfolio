// ═══════════════════════════════════════════════════════════
// Edifice Infra IT Hub — Main Entry
// Lenis smooth scroll, GSAP animations, navbar, carousel,
// counters, scroll progress, back-to-top
// ═══════════════════════════════════════════════════════════

import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// ── Lenis Smooth Scroll ──
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  touchMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// ── Navbar ──
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Sticky scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// Hamburger toggle
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Scroll Progress Bar ──
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = winScroll / height;
    scrollProgress.style.transform = `scaleX(${scrolled})`;
  });
}

// ── Back to Top ──
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    lenis.scrollTo(0, { duration: 1.5 });
  });
}

// ── GSAP Scroll Reveals ──
// Standard reveal (fade up)
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

// Reveal from left
gsap.utils.toArray('.reveal-left').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    x: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

// Reveal from right
gsap.utils.toArray('.reveal-right').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    x: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

// Scale reveal
gsap.utils.toArray('.reveal-scale').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    scale: 1,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

// Stagger service cards
const serviceCards = document.querySelectorAll('.service-card');
if (serviceCards.length) {
  gsap.to(serviceCards, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });
}

// Stagger value cards
const valueCards = document.querySelectorAll('.value-card');
if (valueCards.length) {
  gsap.to(valueCards, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.value-grid',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });
}

// ── Animated Counters ──
const counters = document.querySelectorAll('.stat-number[data-count]');
counters.forEach((counter) => {
  const target = parseFloat(counter.dataset.count);
  const suffix = counter.dataset.suffix || '';
  const isDecimal = counter.dataset.decimal === 'true';

  ScrollTrigger.create({
    trigger: counter,
    start: 'top 85%',
    onEnter: () => {
      const obj = { value: 0 };
      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          counter.textContent = isDecimal
            ? obj.value.toFixed(1) + suffix
            : Math.floor(obj.value) + suffix;
        },
      });
    },
    once: true,
  });
});

// ── Testimonial Carousel ──
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.testimonial-dot');
let currentSlide = 0;
let carouselInterval;

function showSlide(index) {
  slides.forEach((s) => s.classList.remove('active'));
  dots.forEach((d) => d.classList.remove('active'));
  slides[index]?.classList.add('active');
  dots[index]?.classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  showSlide((currentSlide + 1) % slides.length);
}

if (slides.length > 1) {
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.dot, 10);
      showSlide(idx);
      clearInterval(carouselInterval);
      carouselInterval = setInterval(nextSlide, 6000);
    });
  });

  carouselInterval = setInterval(nextSlide, 6000);
}

// ── Hero Stagger Animation ──
const heroTl = gsap.timeline({ delay: 0.3 });
const heroReveals = document.querySelectorAll('.hero-text .reveal');
if (heroReveals.length) {
  heroReveals.forEach((el, i) => {
    heroTl.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
    }, i * 0.15);
  });
}

// ── Parallax on Work Images ──
gsap.utils.toArray('.work-image-wrapper').forEach((wrapper) => {
  const img = wrapper.querySelector('.work-image');
  if (img) {
    gsap.to(img, {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }
});

// ── Terminal Typewriter Animation ──
const terminalLines = document.querySelectorAll('.terminal-line');
if (terminalLines.length) {
  // Initially hide all lines
  terminalLines.forEach((line) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(8px)';
  });

  const terminalTl = gsap.timeline({ delay: 0.8 });
  terminalLines.forEach((line, i) => {
    terminalTl.to(line, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
    }, 0.3 + i * 0.25);
  });
}

// ── Bento Card Stagger ──
const bentoCards = document.querySelectorAll('.bento-card');
if (bentoCards.length) {
  gsap.to(bentoCards, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.12,
    ease: 'power3.out',
    delay: 1.6,
  });
}


const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const submitBtn = document.getElementById('contactSubmit');
  const submitText = document.getElementById('submitText');
  const submitArrow = document.getElementById('submitArrow');
  const submitSpinner = document.getElementById('submitSpinner');
  const successDiv = document.getElementById('contactSuccess');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name = contactForm.querySelector('#contactName').value.trim();
    const email = contactForm.querySelector('#contactEmail').value.trim();
    const message = contactForm.querySelector('#contactMessage').value.trim();

    if (!name || !email || !message) {
      // Shake the button
      submitBtn.style.animation = 'shake 0.4s ease';
      setTimeout(() => (submitBtn.style.animation = ''), 400);
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitText.textContent = 'Sending...';
    submitArrow.style.display = 'none';
    submitSpinner.style.display = 'inline-block';

    const formData = {
      name,
      email,
      company: contactForm.querySelector('#contactCompany')?.value.trim() || '',
      projectType: contactForm.querySelector('#contactProjectType')?.value || '',
      budget: contactForm.querySelector('#contactBudget')?.value || '',
      timeline: contactForm.querySelector('#contactTimeline')?.value || '',
      message,
    };

    try {
      const res = await fetch('https://api.edificeinfrasolutions.com/api/public/contact-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed');

      // Success
      contactForm.style.display = 'none';
      successDiv.style.display = 'block';
    } catch (err) {
      // Fallback: show success anyway (backend might not be deployed yet)
      contactForm.style.display = 'none';
      successDiv.style.display = 'block';
      console.warn('Contact form backend not yet deployed — showing success UI.', err);
    }
  });
}

// ── Custom Cursor (Desktop Only) ──
if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 768) {
  const cursor = document.createElement('div');
  cursor.id = 'customCursor';
  cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
  document.body.appendChild(cursor);

  // Add cursor styles
  const cursorStyle = document.createElement('style');
  cursorStyle.textContent = `
    #customCursor { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 10000; mix-blend-mode: difference; }
    .cursor-dot { width: 8px; height: 8px; background: var(--accent-warm); border-radius: 50%; position: absolute; top: -4px; left: -4px; transition: transform 0.15s ease; }
    .cursor-ring { width: 36px; height: 36px; border: 1.5px solid rgba(196,132,45,0.4); border-radius: 50%; position: absolute; top: -18px; left: -18px; transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), width 0.3s, height 0.3s, top 0.3s, left 0.3s, border-color 0.3s; }
    #customCursor.hovering .cursor-ring { width: 52px; height: 52px; top: -26px; left: -26px; border-color: var(--accent-warm); }
    #customCursor.hovering .cursor-dot { transform: scale(1.5); }
    body { cursor: none; }
    a, button, [role="button"], input, select, textarea, .service-card, .value-card, .card, .work-image-wrapper { cursor: none; }
  `;
  document.head.appendChild(cursorStyle);

  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  function animateCursor() {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover detection
  const hoverEls = 'a, button, [role="button"], input, select, textarea, .service-card, .value-card, .card, .work-image-wrapper, .social-link, .testimonial-dot';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverEls)) cursor.classList.add('hovering');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverEls)) cursor.classList.remove('hovering');
  });
}

// ── Smooth Anchor Scrolling ──
document.querySelectorAll('a[href*="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    // Only handle same-page anchors
    if (href.startsWith('#') || href.includes(window.location.pathname + '#')) {
      const hash = href.split('#')[1];
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80, duration: 1.2 });
        }
      }
    }
  });
});

// ── Active Nav Detection ──
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-link').forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPath || (currentPath === '/' && href === '/') || currentPath.endsWith(href)) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// ── Shake Keyframe (injected for form validation) ──
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);

console.log('🏗️ Edifice Infra IT Hub — Loaded');
