// Sticky nav scroll effect
const nav = document.querySelector('nav');
function updateNav() {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const links  = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
  });
  // Close on link click (mobile)
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.textContent = '☰';
  }));
}

// Mark active nav link by current page
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === current || (current === '' && href === 'index.html')) {
    a.classList.add('active');
  } else {
    a.classList.remove('active');
  }
});

// Convert inline page-toc into sticky left sidebar
const toc = document.querySelector('.page-toc');
if (toc) {
  const container = toc.parentElement;
  const sidebar = document.createElement('aside');
  sidebar.className = 'page-sidebar';

  const isHome = current === 'index.html' || current === '';
  if (!isHome) {
    const backBtn = document.createElement('a');
    backBtn.href = 'index.html';
    backBtn.className = 'sidebar-back';
    backBtn.textContent = 'Home';
    sidebar.appendChild(backBtn);
  }
  sidebar.appendChild(toc);

  const main = document.createElement('div');
  main.className = 'page-main';
  while (container.firstChild) {
    main.appendChild(container.firstChild);
  }
  container.classList.add('sidebar-layout');
  container.removeAttribute('style');
  container.appendChild(sidebar);
  container.appendChild(main);
}

// Fade-in on scroll (Intersection Observer)
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => observer.observe(el));
}
