// Mobile navigation toggle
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

// Basic contact form check (full validation is added in Assignment 3)
document.getElementById('contact-form').addEventListener('submit', e => {
  const form = e.target;
  const status = document.getElementById('form-status');
  if (!form.checkValidity()) {
    e.preventDefault();
    status.textContent = 'Please fill in all fields correctly.';
  } else {
    status.textContent = 'Opening your email app...';
  }
});
