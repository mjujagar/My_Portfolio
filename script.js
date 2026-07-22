const header = document.querySelector('header');
const menuButton = document.querySelector('#menu');
const navLinks = document.querySelector('#links');
const year = document.querySelector('#year');

window.addEventListener('scroll', () => {
  if (header) {
    header.style.boxShadow = window.scrollY > 10 ? '0 8px 28px #123c6517' : 'none';
  }
});

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

if (year) {
  year.textContent = new Date().getFullYear();
}
