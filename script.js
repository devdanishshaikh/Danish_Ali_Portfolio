/**
 * Danish Ali Portfolio — script.js
 * Features: loader, hero canvas, typed text, scroll progress,
 * sticky nav, AOS, skill bar animations, counters, theme toggle,
 * contact form, email copy, back-to-top, toast notifications
 */

/* ── Utility: Toast ───────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

/* ── Loader ───────────────────────────────────────── */
let loaderDone = false;

function hideLoader() {
  if (loaderDone) return;
  loaderDone = true;

  const loader = document.getElementById('loader');
  if (!loader) {
    initAOS();
    return;
  }

  loader.classList.add('hidden');
  loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  setTimeout(() => {
    if (loader.isConnected) loader.remove();
  }, 800);
  initAOS();
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 2200);
});

window.addEventListener('load', () => {
  setTimeout(hideLoader, 500);
});

setTimeout(hideLoader, 4200);

/* ── AOS Init ─────────────────────────────────────── */
function initAOS() {
  if (!window.AOS) return;
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60
  });
}

/* ── Hero Canvas — Constellation ─────────────────── */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: -9999, y: -9999 };
  const COUNT = 80, LINE_DIST = 130, MOUSE_DIST = 160;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function Particle() {
    this.x = rand(0, W);
    this.y = rand(0, H);
    this.vx = rand(-0.3, 0.3);
    this.vy = rand(-0.3, 0.3);
    this.r = rand(1, 2.5);
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, () => new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const col = isDark ? '108,99,255' : '108,99,255';

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},0.45)`;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINE_DIST) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${col},${0.15 * (1 - dist / LINE_DIST)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      // mouse interaction
      const mx = particles[i].x - mouse.x;
      const my = particles[i].y - mouse.y;
      const md = Math.sqrt(mx * mx + my * my);
      if (md < MOUSE_DIST) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${col},${0.25 * (1 - md / MOUSE_DIST)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  init();
  draw();
})();

/* ── Typed Text ───────────────────────────────────── */
(function () {
  const roles = [
    'Frontend Developer',
    'Python Developer',
    'Tech Enthusiast',
    'Future Data Scientist',
    'Problem Solver'
  ];
  const el = document.getElementById('typed-text');
  if (!el) return;
  let ri = 0, ci = 0, deleting = false;
  const typeDelay = 80, deleteDelay = 45, pauseAfter = 1800, pauseBefore = 400;

  function type() {
    const current = roles[ri];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) {
        deleting = true;
        setTimeout(type, pauseAfter);
        return;
      }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(type, pauseBefore);
        return;
      }
    }
    setTimeout(type, deleting ? deleteDelay : typeDelay);
  }
  setTimeout(type, 1000);
})();

/* ── Scroll Progress ──────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
  const pct = Math.min(100, (scrolled / maxScroll) * 100);
  const progress = document.getElementById('scroll-progress');
  if (progress) progress.style.width = pct + '%';

  // Sticky navbar
  const nav = document.getElementById('navbar');
  if (nav) {
    scrolled > 60 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
  }

  // Back to top
  const btn = document.getElementById('backToTop');
  if (btn) {
    scrolled > 400 ? btn.classList.add('visible') : btn.classList.remove('visible');
  }

  // Active nav link
  updateActiveNav();
});

/* ── Active Nav Link ─────────────────────────────── */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

/* ── Back to Top ──────────────────────────────────── */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Theme Toggle ─────────────────────────────────── */
(function () {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;
  if (!toggle || !icon) return;
  const stored = localStorage.getItem('da-theme') || 'dark';
  html.setAttribute('data-theme', stored);
  updateIcon(stored);

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('da-theme', next);
    updateIcon(next);
  });

  function updateIcon(theme) {
    icon.className = theme === 'dark' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
  }
})();

/* Mobile Navigation */
(function () {
  const nav = document.getElementById('navbar');
  const menu = document.getElementById('navbarNav');
  const toggle = nav ? nav.querySelector('.navbar-toggler') : null;
  const links = menu ? menu.querySelectorAll('.nav-link') : [];
  const mobileQuery = window.matchMedia('(max-width: 767.98px)');

  if (!nav || !menu || !toggle) return;

  function isOpen() {
    return document.body.classList.contains('nav-open');
  }

  function setMenu(open) {
    const shouldOpen = open && mobileQuery.matches;
    document.body.classList.toggle('nav-open', shouldOpen);
    menu.classList.toggle('show', shouldOpen);
    toggle.setAttribute('aria-expanded', String(shouldOpen));
  }

  toggle.addEventListener('click', event => {
    event.stopPropagation();
    setMenu(!isOpen());
  });

  links.forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', event => {
    if (!mobileQuery.matches || !isOpen()) return;
    if (!nav.contains(event.target)) setMenu(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  const handleViewportChange = () => setMenu(false);
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener('change', handleViewportChange);
  } else {
    mobileQuery.addListener(handleViewportChange);
  }
})();

/* ── Skill Bars ───────────────────────────────────── */
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-group').forEach(g => observer.observe(g));
})();

/* ── Animated Counters ────────────────────────────── */
(function () {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current >= target) clearInterval(timer);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
})();

/* ── Email Copy ───────────────────────────────────── */
const emailCopy = document.getElementById('emailCopy');
if (emailCopy) {
  emailCopy.addEventListener('click', () => {
    if (!navigator.clipboard) {
      showToast('shaikhdani710@gmail.com');
      return;
    }
    navigator.clipboard.writeText('shaikhdani710@gmail.com').then(() => {
      showToast('Email copied to clipboard');
    }).catch(() => {
      showToast('shaikhdani710@gmail.com');
    });
  });
}

/* ── Contact Form ─────────────────────────────────── */
// Form now uses FormSubmit (action on the <form> tag).
// We just show a loading state while submitting.
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function () {
    const btn = document.getElementById('formSubmitBtn');
    if (btn) {
      btn.innerHTML = '<span>Sending…</span><i class="bi bi-hourglass-split"></i>';
      btn.disabled = true;
    }
  });
})();

/* ── Resume Button ────────────────────────────────── */
// Resume download is handled natively by the <a download> tag — no JS needed.

/* ── Project Filter ───────────────────────────────── */
(function () {
  const btns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.proj-item');
  const categories = document.querySelectorAll('.projects-category');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      if (filter === 'all') {
        categories.forEach(c => c.style.display = '');
        items.forEach(i => { i.style.display = ''; });
      } else {
        categories.forEach(cat => {
          const hasVisible = [...cat.querySelectorAll('.proj-item')].some(i => i.dataset.cat === filter);
          cat.style.display = hasVisible ? '' : 'none';
        });
        items.forEach(i => {
          i.style.display = i.dataset.cat === filter ? '' : 'none';
        });
      }
    });
  });
})();

/* ── Lightbox ─────────────────────────────────────── */
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-img').alt = caption;
  document.getElementById('lb-caption').textContent = caption;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});
