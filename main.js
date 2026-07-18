/* ==========================================================================
   MOBILE NAV TOGGLE
   ========================================================================== */
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   HERO TERMINAL TYPING EFFECT
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeText(el, text, speed = 30) {
  return new Promise((resolve) => {
    if (!el) return resolve();
    if (prefersReducedMotion) {
      el.textContent = text;
      return resolve();
    }
    let i = 0;
    el.textContent = '';
    const interval = setInterval(() => {
      el.textContent += text.charAt(i);
      i += 1;
      if (i >= text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

async function runTerminalSequence() {
  const commandEl = document.getElementById('typedCommand');
  const output1 = document.getElementById('typedOutput1');
  const output2 = document.getElementById('typedOutput2');

  await typeText(commandEl, 'Adewest ./enumerate --target=enterprise --scope=full');
  await new Promise((r) => setTimeout(r, 300));

  if (output1) {
    output1.hidden = false;
    output1.style.opacity = '0';
    requestAnimationFrame(() => {
      output1.style.transition = 'opacity 0.4s ease';
      output1.style.opacity = '1';
    });
  }
  await new Promise((r) => setTimeout(r, 350));

  if (output2) {
    output2.hidden = false;
    output2.style.opacity = '0';
    requestAnimationFrame(() => {
      output2.style.transition = 'opacity 0.4s ease';
      output2.style.opacity = '1';
    });
  }
}

runTerminalSequence();

/* ==========================================================================
   SCROLL REVEAL
   ========================================================================== */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ==========================================================================
   CONTACT FORM — posts to the Node/Postgres backend in /server
   ========================================================================== */
// TODO: replace with your deployed API's URL (see server/README.md).
// Use 'http://localhost:3000/api/contact' while testing locally.
const CONTACT_API_URL = 'https://your-api-domain.com/api/contact';

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const payload = Object.fromEntries(new FormData(contactForm));

    // Honeypot: real visitors never fill this hidden field. If it's filled,
    // quietly pretend success instead of telling a bot it was caught.
    if (payload.company) {
      if (formStatus) {
        formStatus.textContent = '> message received — I\u2019ll get back to you soon';
      }
      contactForm.reset();
      return;
    }
    delete payload.company;

    const submitBtn = contactForm.querySelector('.form-submit');
    if (submitBtn) submitBtn.disabled = true;
    if (formStatus) formStatus.textContent = '> sending...';

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message = Array.isArray(result.errors) && result.errors.length
          ? result.errors.join(' ')
          : 'Something went wrong. Please try again.';
        throw new Error(message);
      }

      if (formStatus) {
        formStatus.textContent = '> message received — I\u2019ll get back to you soon';
      }
      contactForm.reset();
    } catch (err) {
      console.error('Contact form error:', err);
      if (formStatus) {
        formStatus.textContent = `> ${err.message || 'something went wrong — try emailing me directly'}`;
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ==========================================================================
   FOOTER YEAR
   ========================================================================== */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
