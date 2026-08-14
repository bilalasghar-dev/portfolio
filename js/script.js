document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById('primary-menu');
  const toggler = document.querySelector('.navbar-toggler');
  if (menu && toggler) {
    toggler.addEventListener('click', () => {
      const expanded = toggler.getAttribute('aria-expanded') === 'true';
      toggler.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('show', !expanded);
    });
  }
  document.querySelectorAll('#primary-menu a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (menu && toggler) {
        menu.classList.remove('show');
        toggler.setAttribute('aria-expanded', 'false');
      }
    });
  });

  const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const sections = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0.01, 0.25] });
    sections.forEach((section) => observer.observe(section));
  }
});
