(() => {
  'use strict';

  const modal = document.getElementById('request-modal');
  const openButtons = document.querySelectorAll('[data-request-open]');
  const closeButtons = document.querySelectorAll('[data-request-close]');
  const forms = document.querySelectorAll('.request-form');

  if (!modal) return;

  document.body.appendChild(modal);

  function openModal(event) {
    if (event) event.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const firstInput = modal.querySelector('input, textarea, button');
    if (firstInput) window.setTimeout(() => firstInput.focus({ preventScroll: true }), 80);
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openButtons.forEach(button => button.addEventListener('click', openModal));
  closeButtons.forEach(button => button.addEventListener('click', closeModal));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  forms.forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      alert('Демо-режим: заявка не отправляется. На следующем этапе можно подключить Telegram, e-mail или CRM.');
      closeModal();
    });
  });
})();
