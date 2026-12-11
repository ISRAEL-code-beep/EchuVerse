(() => {
  const dialog = document.querySelector('#design-dialog');
  const cards = [...document.querySelectorAll('.design-card')];
  const fullImage = document.querySelector('#design-full');
  const position = document.querySelector('#design-position');
  const closeButton = document.querySelector('#design-close');
  const previousButton = document.querySelector('#design-prev');
  const nextButton = document.querySelector('#design-next');

  if (
    !dialog ||
    !cards.length ||
    !fullImage ||
    !position ||
    !closeButton ||
    !previousButton ||
    !nextButton
  ) {
    return;
  }

  let activeIndex = 0;
  let opener = null;

  function showDesign(index) {
    activeIndex = (index + cards.length) % cards.length;

    const image = cards[activeIndex].querySelector('img');

    if (!image) return;

    fullImage.src = image.src;
    fullImage.alt = image.alt;
    position.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
      cards.length
    ).padStart(2, '0')}`;
  }

  document.querySelectorAll('[data-design]').forEach((button) => {
    button.addEventListener('click', () => {
      opener = button;
      showDesign(Number(button.dataset.design) - 1);
      dialog.showModal();
      document.body.classList.add('design-preview-open');
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showDesign(activeIndex - 1));
  nextButton.addEventListener('click', () => showDesign(activeIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    showDesign(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('design-preview-open');
    opener?.focus();
  });
})();
