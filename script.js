// ---------- Mobile navigation ----------
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Escape closes the menu and returns focus to the button
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});

// ---------- Header shadow, back-to-top button, active link ----------
const toTop = document.querySelector('.to-top');
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = [...document.querySelectorAll('main section[id]')];

const progress = document.querySelector('.progress');

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 600);

  // highlight the link of the section currently in view
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Fade sections in as they scroll into view ----------
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

// ---------- Contact form validation ----------
const form = document.getElementById('contact-form');
const fields = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  message: document.getElementById('message')
};
const statusBox = document.getElementById('form-status');
const counter = document.getElementById('message-count');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getError(field) {
  const value = field.value.trim();
  if (field === fields.name) {
    if (value === '') return 'Please enter your name.';
    if (value.length < 2) return 'Your name must be at least 2 characters.';
  }
  if (field === fields.email) {
    if (value === '') return 'Please enter your email address.';
    if (!emailPattern.test(value)) return 'Enter a valid email, like name@example.com.';
  }
  if (field === fields.message) {
    if (value === '') return 'Please write a message.';
    if (value.length < 10) return 'Your message must be at least 10 characters.';
  }
  return '';
}

function showError(field) {
  const error = getError(field);
  const box = document.getElementById(field.id + '-error');
  box.textContent = error;
  field.setAttribute('aria-invalid', error ? 'true' : 'false');
  field.classList.toggle('valid', !error);
  return error === '';
}

// check a field when the user leaves it, then keep checking while they fix it
Object.values(fields).forEach(field => {
  field.addEventListener('blur', () => showError(field));
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') showError(field);
  });
});

fields.message.addEventListener('input', () => {
  const n = fields.message.value.trim().length;
  counter.textContent = n >= 10 ? n + ' characters' : n + ' / 10 characters minimum';
});

form.addEventListener('submit', e => {
  e.preventDefault();
  statusBox.className = '';

  const results = Object.values(fields).map(showError);
  if (results.includes(false)) {
    const firstBad = Object.values(fields).find(f => f.getAttribute('aria-invalid') === 'true');
    statusBox.textContent = 'Please fix the highlighted fields.';
    statusBox.classList.add('error');
    firstBad.focus();
    return;
  }

  // No server on GitHub Pages, so open the visitor's email app with the message filled in.
  const subject = encodeURIComponent('Portfolio message from ' + fields.name.value.trim());
  const body = encodeURIComponent(
    fields.message.value.trim() + '\n\n' + fields.name.value.trim() + '\n' + fields.email.value.trim()
  );
  statusBox.textContent = 'Thanks, ' + fields.name.value.trim() + '! Opening your email app to send your message.';
  statusBox.classList.add('success');
  window.location.href = 'mailto:william.avelar@example.com?subject=' + subject + '&body=' + body;

  form.reset();
  Object.values(fields).forEach(f => {
    f.removeAttribute('aria-invalid');
    f.classList.remove('valid');
  });
  counter.textContent = '0 / 10 characters minimum';
});
