/* ================================================================
   Reecha K C – E-Portfolio  |  scripts.js
   ================================================================ */

/* ─── 1. Sticky Navbar ─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ─── 2. Mobile Menu Toggle ────────────────────────────────────── */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu    = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
});

// Close menu when a link is clicked
mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

/* ─── 3. Scroll Reveal ─────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire only once
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── 4. Hero Card Float (after fade-in completes) ─────────────── */
setTimeout(() => {
  document.querySelectorAll('.hero-card').forEach((card, i) => {
    card.style.animation = `cardFloat ${6 + i}s ${i * 0.8}s ease-in-out infinite`;
  });
}, 1500);

/* ─── 5. Active Nav Highlight on Scroll ────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'text-teal-700',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));

/* ─── 6. Footer Year ────────────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ─── 7. Contact Form Validation & Submission ───────────────────── */
const form          = document.getElementById('contact-form');
const submitBtn     = document.getElementById('submit-btn');
const btnText       = document.getElementById('btn-text');
const btnSpinner    = document.getElementById('btn-spinner');
const successBanner = document.getElementById('form-success');
const errorBanner   = document.getElementById('form-error-global');

/**
 * Validate a single field.
 * @param {HTMLElement} field
 * @returns {boolean} true if valid
 */
function validateField(field) {
  const errorEl = document.getElementById(`${field.id}-error`);
  let message   = '';

  field.classList.remove('error');

  if (!field.value.trim()) {
    message = 'This field is required.';
  } else if (field.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value.trim())) {
      message = 'Please enter a valid email address.';
    }
  } else if (field.id === 'name' && field.value.trim().length < 2) {
    message = 'Name must be at least 2 characters.';
  } else if (field.id === 'message' && field.value.trim().length < 10) {
    message = 'Message must be at least 10 characters.';
  }

  if (message) {
    field.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  if (errorEl) errorEl.textContent = '';
  return true;
}

// Live validation on blur
['name', 'email', 'subject', 'message'].forEach(id => {
  const field = document.getElementById(id);
  if (field) {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  }
});

/**
 * Simulate an async form submission.
 * In production, replace this with a real fetch() call to
 * Formspree, EmailJS, Netlify Forms, or your own backend.
 *
 * @param {Object} data - Form data object
 * @returns {Promise<boolean>} resolves true on success
 */
async function submitForm(data) {
  // ── Option A: Formspree (recommended for GitHub Pages) ──────────
  // Uncomment and replace YOUR_FORM_ID after creating an account at formspree.io
  //
  // const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  //   method : 'POST',
  //   headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  //   body   : JSON.stringify(data),
  // });
  // return res.ok;

  // ── Option B: EmailJS ───────────────────────────────────────────
  // See: https://www.emailjs.com/
  // emailjs.send('SERVICE_ID', 'TEMPLATE_ID', data);

  // ── Fallback: mailto link (always works, no backend needed) ─────
  return new Promise(resolve => {
    const subject  = encodeURIComponent(`Portfolio Contact: ${data.subject}`);
    const body     = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    window.location.href = `mailto:reechakc21@gmail.com?subject=${subject}&body=${body}`;
    // Give mailto a moment then resolve
    setTimeout(() => resolve(true), 800);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Hide old banners
  successBanner.classList.add('hidden');
  errorBanner.classList.add('hidden');

  // Validate all fields
  const fields  = ['name', 'email', 'subject', 'message'].map(id => document.getElementById(id));
  const isValid = fields.every(f => validateField(f));

  if (!isValid) {
    // Scroll to first error
    const firstError = fields.find(f => f.classList.contains('error'));
    if (firstError) firstError.focus();
    return;
  }

  // Collect data
  const data = {
    name   : document.getElementById('name').value.trim(),
    email  : document.getElementById('email').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim(),
  };

  // Loading state
  submitBtn.disabled = true;
  btnText.classList.add('hidden');
  btnSpinner.classList.remove('hidden');

  try {
    const ok = await submitForm(data);

    if (ok) {
      form.reset();
      successBanner.classList.remove('hidden');
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      errorBanner.classList.remove('hidden');
    }
  } catch (err) {
    console.error('Form submission error:', err);
    errorBanner.classList.remove('hidden');
  } finally {
    submitBtn.disabled = false;
    btnText.classList.remove('hidden');
    btnSpinner.classList.add('hidden');
  }
});

/* ─── 8. Smooth Scroll for anchor links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height buffer
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── 9. Certificate card: graceful fallback if PDF missing ──────── */
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', (e) => {
    const href = card.getAttribute('href');
    if (!href || href.includes('YOUR_FILE')) {
      e.preventDefault();
      alert('Certificate PDF not found. Please upload the file to assets/certificates/');
    }
  });
});