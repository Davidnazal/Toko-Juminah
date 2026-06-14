/* ============================================================
   TOKO JUMINAH — Company Profile JavaScript
   js/main.js
   ============================================================ */

'use strict';

/* ========== 1. NAVBAR SCROLL ========== */
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');
const navLinks  = document.querySelectorAll('.nav-link');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load


/* ========== 2. HAMBURGER MENU ========== */
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);

  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Close menu when clicking outside (overlay gelap di kiri drawer)
document.addEventListener('click', (e) => {
  if (
    navMenu.classList.contains('open') &&
    !navMenu.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }
});

// Close menu juga saat tekan tombol Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }
});


/* ========== 3. ACTIVE NAV LINK ON SCROLL ========== */
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');
    const matchingLink  = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (!matchingLink) return;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      matchingLink.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveNavLink, { passive: true });
setActiveNavLink();


/* ========== 4. HERO IMAGE AUTO-SLIDER ========== */
const heroSlides   = document.querySelectorAll('.hero__slide');
let   currentSlide = 0;
const SLIDE_DELAY  = 4000; // 4 detik per slide

function goToSlide(index) {
  heroSlides[currentSlide].classList.remove('active');
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

let slideTimer;
if (heroSlides.length > 1 && !document.getElementById('slider-dots')) {
  // Hanya jalankan interval polos kalau tidak ada fungsi dots (fallback)
  // Kalau ada dots, kita akan inisiasi interval di buildSliderDots
}

// Slider dots — buat indikator titik di bawah hero
(function buildSliderDots() {
  if (heroSlides.length < 2) return;

  const dotsWrap = document.createElement('div');
  dotsWrap.className = 'slider-dots';
  dotsWrap.id = 'slider-dots';
  dotsWrap.style.cssText = `
    position: absolute;
    bottom: 72px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 3;
    display: flex;
    gap: 8px;
  `;

  heroSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' slider-dot--active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.style.cssText = `
      width: ${i === 0 ? '24px' : '8px'};
      height: 8px;
      border-radius: 999px;
      background: ${i === 0 ? '#e85d04' : 'rgba(255,255,255,0.45)'};
      border: none;
      cursor: pointer;
      transition: all 0.4s ease;
      padding: 0;
    `;
    dot.addEventListener('click', () => {
      goToSlide(i);
      updateDots();
    });
    dotsWrap.appendChild(dot);
  });

  // Append after overlay inside hero
  document.querySelector('.hero').appendChild(dotsWrap);

  // Update dots after each slide transition
  const origNextSlide = nextSlide;

  function updateDots() {
    const dots = dotsWrap.querySelectorAll('.slider-dot');
    dots.forEach((d, i) => {
      const isActive = i === currentSlide;
      d.style.width      = isActive ? '24px' : '8px';
      d.style.background = isActive ? '#e85d04' : 'rgba(255,255,255,0.45)';
    });
  }

  // Mulai interval yang juga update dots
  slideTimer = setInterval(() => {
    nextSlide();
    updateDots();
  }, SLIDE_DELAY);
})();


/* ========== 5. ANIMATED COUNTER ========== */
function animateCounter(el, target, duration = 1800) {
  let start     = 0;
  const step    = Math.ceil(target / (duration / 16));
  const timer   = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString('id-ID');
      clearInterval(timer);
    } else {
      el.textContent = start.toLocaleString('id-ID');
    }
  }, 16);
}

const counterEls  = document.querySelectorAll('.stat-card__number[data-target]');
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  const heroStats = document.getElementById('hero-stats');
  if (!heroStats) return;

  const rect = heroStats.getBoundingClientRect();
  if (rect.top < window.innerHeight - 50) {
    countersStarted = true;
    counterEls.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
    });
  }
}

window.addEventListener('scroll', startCounters, { passive: true });
// Try immediately in case hero is already visible
setTimeout(startCounters, 400);


/* ========== 6. SCROLL REVEAL ANIMATION ========== */
const revealTargets = [
  '#about-header',
  '#about-image',
  '#about-content',
  '#layanan-header',
  '#service-eceran',
  '#service-grosir',
  '#service-antar',
  '#galeri-header',
  '#galeri-1',
  '#galeri-2',
  '#galeri-3',
  '#kontak-header',
  '#kontak-info',
  '#kontak-form-wrap',
];

const revealEls = [];

revealTargets.forEach((selector, index) => {
  const el = document.querySelector(selector);
  if (!el) return;

  el.classList.add('reveal');
  el.style.transitionDelay = `${(index % 3) * 0.1}s`;
  revealEls.push(el);
});

function handleReveal() {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleReveal, { passive: true });
handleReveal(); // run on load


/* ========== 7. SMOOTH ANCHOR SCROLLING ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const navbarHeight = navbar.offsetHeight;
    const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});


/* ========== 8. CONTACT FORM SUBMISSION ========== */
const contactForm    = document.getElementById('kontak-form');
const formSuccess    = document.getElementById('form-success');
const submitBtn      = document.getElementById('btn-submit');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama   = document.getElementById('input-nama').value.trim();
    const pesan  = document.getElementById('input-pesan').value.trim();

    if (!nama || !pesan) {
      shakeForm();
      return;
    }

    // Simulate sending
    submitBtn.disabled    = true;
    submitBtn.textContent = '⏳ Mengirim...';

    setTimeout(() => {
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Kirim Pesan 📨';
      formSuccess.hidden    = false;
      contactForm.reset();

      setTimeout(() => {
        formSuccess.hidden = true;
      }, 5000);
    }, 1200);
  });
}

function shakeForm() {
  const formWrap = document.getElementById('kontak-form-wrap');
  formWrap.style.animation = 'shake 0.4s ease';
  setTimeout(() => { formWrap.style.animation = ''; }, 400);
}

// Inject shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-6px); }
    80%       { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);


/* ========== 9. GALERI LIGHTBOX ========== */
const galeriItems = document.querySelectorAll('.galeri__item');

// Create lightbox elements
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.style.cssText = `
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.92);
  backdrop-filter: blur(10px);
  display: none;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
  padding: 24px;
`;

const lightboxImg = document.createElement('img');
lightboxImg.style.cssText = `
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
  cursor: default;
`;

const lightboxClose = document.createElement('button');
lightboxClose.textContent = '✕';
lightboxClose.style.cssText = `
  position: fixed;
  top: 20px;
  right: 24px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  font-size: 1.2rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
`;
lightboxClose.addEventListener('mouseenter', () => {
  lightboxClose.style.background = 'rgba(232,93,4,0.7)';
});
lightboxClose.addEventListener('mouseleave', () => {
  lightboxClose.style.background = 'rgba(255,255,255,0.1)';
});

lightbox.appendChild(lightboxImg);
lightbox.appendChild(lightboxClose);
document.body.appendChild(lightbox);

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  lightbox.style.animation = 'fadeInLightbox 0.25s ease';
}

function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

galeriItems.forEach(item => {
  const img = item.querySelector('img');
  if (!img) return;

  item.style.cursor = 'zoom-in';
  item.addEventListener('click', () => openLightbox(img.src, img.alt));
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
lightboxClose.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

const lbStyle = document.createElement('style');
lbStyle.textContent = `
  @keyframes fadeInLightbox {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`;
document.head.appendChild(lbStyle);


/* ========== 10. NAVBAR HIDE ON SCROLL DOWN / SHOW ON SCROLL UP ========== */
/* Dinonaktifkan agar tidak bentrok dengan mobile menu translateY */
navbar.style.transition = 'background 0.35s, padding 0.35s, box-shadow 0.35s';


/* ========== 11. CONSOLE EASTER EGG ========== */
console.log(
  '%c🛒 TOKO JUMINAH %c\nToko Eceran & Grosir Terpercaya\nDibuat dengan ❤️',
  'background: linear-gradient(135deg, #e85d04, #faa307); color: #fff; font-size: 18px; font-weight: bold; padding: 8px 16px; border-radius: 8px 0 0 8px;',
  'background: #181818; color: #faa307; font-size: 12px; padding: 8px 12px; border-radius: 0 8px 8px 0;'
);
