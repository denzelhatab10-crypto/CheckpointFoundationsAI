// Smooth scroll for CTA button
document.querySelector('.cta-btn').addEventListener('click', function(e) {
  e.preventDefault();
  // If a projects section exists later, scroll to it
  const projects = document.getElementById('projects');
  if (projects) {
    projects.scrollIntoView({ behavior: 'smooth' });
  }
});

const themeToggle = document.getElementById('theme-toggle');
const storedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

function applyTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  const icon = theme === 'light' ? '☀️' : '🌙';
  const label = theme === 'light' ? 'Light' : 'Dark';
  themeToggle.querySelector('.theme-icon').textContent = icon;
  themeToggle.querySelector('.theme-label').textContent = label;
}

if (themeToggle) {
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', function() {
    const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });
}

// Entrance animation triggered on load
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
});

// Parallax effect for floating shapes on mouse move
document.addEventListener('mousemove', function(e) {
  const shapes = document.querySelectorAll('.shape');
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  shapes.forEach(function(shape, i) {
    const speed = (i + 1) * 0.5;
    shape.style.transform += ' translate(' + (x * speed) + 'px, ' + (y * speed) + 'px)';
  });
});
