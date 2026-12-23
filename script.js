// Keep only one service open at a time; pause videos when a service is closed.
document.querySelectorAll('.service').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.service').forEach((other) => {
        if (other !== item) {
          other.open = false;
        }
      });
    } else {
      item.querySelectorAll('video').forEach((video) => video.pause());
    }
  });
});

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

function closeNavMenu() {
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'فتح القائمة');
  navMenu.classList.remove('is-open');
}

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';

  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'فتح القائمة' : 'إغلاق القائمة');
  navMenu.classList.toggle('is-open', !isOpen);
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    closeNavMenu();
    navToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 800 && navToggle.getAttribute('aria-expanded') === 'true') {
    closeNavMenu();
  }
});

// Pause the introductory film when it leaves the viewport to save bandwidth.
const intro = document.querySelector('.hero video');

if ('IntersectionObserver' in window) {
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          intro.play().catch(() => {});
        } else {
          intro.pause();
        }
      });
    },
    { threshold: 0.15 },
  ).observe(intro);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll('.reveal').forEach((element) => {
  observer.observe(element);
});

const backToTop = document.querySelector('.back-to-top');

function updateBackToTopVisibility() {
  const isVisible = window.scrollY > 300;

  backToTop.classList.toggle('is-visible', isVisible);
  backToTop.setAttribute('aria-hidden', String(!isVisible));
}

window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();