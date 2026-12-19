(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const navLinks = nav.querySelectorAll('a');

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    nav.classList.toggle('is-open', !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  }));

  const filters = document.querySelectorAll('.filter-button');
  const cards = document.querySelectorAll('.art-card');
  filters.forEach((filter) => filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  }));

  const dialog = document.querySelector('.art-dialog');
  const dialogImage = dialog.querySelector('.dialog-image img');
  const dialogTitle = dialog.querySelector('.dialog-copy h2');
  const dialogMedium = dialog.querySelector('.dialog-medium');
  const dialogDescription = dialog.querySelector('.dialog-description');
  const closeButton = dialog.querySelector('.dialog-close');

  cards.forEach((card) => card.addEventListener('click', () => {
    const image = card.dataset.full;
    const title = card.dataset.title;
    dialogImage.src = image;
    dialogImage.alt = card.querySelector('img').alt;
    dialogTitle.textContent = title;
    dialogMedium.textContent = card.dataset.medium;
    dialogDescription.textContent = card.dataset.description;
    dialog.showModal();
  }));

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => { dialogImage.removeAttribute('src'); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
