(() => {
  'use strict';
  const weddingDate = new Date('2026-12-05T00:00:00+00:00').getTime();
  const countdownFields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };
  const pad = (value) => String(value).padStart(2, '0');
  function updateCountdown() {
    const remaining = Math.max(0, weddingDate - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);
    countdownFields.days.textContent = pad(Math.floor(totalSeconds / 86400));
    countdownFields.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    countdownFields.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    countdownFields.seconds.textContent = pad(totalSeconds % 60);
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const menuLinks = Array.from(document.querySelectorAll('[data-menu-link]'));
  const menuSections = Array.from(document.querySelectorAll('[data-menu-category]'));
  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });
  if ('IntersectionObserver' in window) {
    const menuObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const key = entry.target.getAttribute('data-menu-category');
        menuLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-menu-link') === key);
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
    menuSections.forEach((section) => menuObserver.observe(section));
  }

  const dialog = document.getElementById('dish-dialog');
  const dialogImage = dialog.querySelector('.dish-dialog__image');
  const dialogTitle = dialog.querySelector('.dish-dialog__caption h2');
  const dialogDescription = dialog.querySelector('.dish-dialog__caption p');
  const closeDialog = dialog.querySelector('.dish-dialog__close');
  function openDish(card) {
    dialogImage.src = card.getAttribute('data-dish-image');
    dialogImage.alt = card.getAttribute('data-dish-title') || '';
    dialogTitle.textContent = card.getAttribute('data-dish-title') || '';
    dialogDescription.textContent = card.getAttribute('data-dish-description') || '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  document.querySelectorAll('[data-dish-title]').forEach((card) => {
    card.addEventListener('click', () => openDish(card));
  });
  closeDialog.addEventListener('click', () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && typeof dialog.close === 'function') dialog.close();
  });
  dialog.addEventListener('close', () => dialogImage.removeAttribute('src'));
})();