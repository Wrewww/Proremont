(() => {
  'use strict';

  const toggle = document.querySelector('.mobile-menu-toggle');
  const menu = document.getElementById('mobileMenu');
  const closeTargets = document.querySelectorAll('[data-mobile-menu-close]');

  if (!toggle || !menu) return;

  function setOpen(isOpen) {
    document.documentElement.classList.toggle('mobile-menu-open', isOpen);
    document.body.classList.toggle('mobile-menu-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));
  }

  toggle.addEventListener('click', () => {
    setOpen(!document.body.classList.contains('mobile-menu-open'));
  });

  closeTargets.forEach(target => {
    target.addEventListener('click', () => setOpen(false));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setOpen(false);
  });

  const desktopQuery = window.matchMedia('(min-width: 761px)');
  desktopQuery.addEventListener('change', event => {
    if (event.matches) setOpen(false);
  });
})();
