// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

// Highlight current page in nav
const links = document.querySelectorAll('.nav .nav-link');
links.forEach(a => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const href = a.getAttribute('href');
  if (href === here) a.style.textDecoration = 'underline';
});

// Simple reveal-on-scroll animations
const observer = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form (demo)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thanks! Your message has been sent.');
    form.reset();
  });
}
