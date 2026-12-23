(() => {
  const cursor = document.getElementById('cursor');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (cursor && finePointer) {
    document.addEventListener('mousemove', (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    });
    document.querySelectorAll('a, button').forEach((element) => {
      element.addEventListener('mouseenter', () => cursor.classList.add('big'));
      element.addEventListener('mouseleave', () => cursor.classList.remove('big'));
    });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  const dialog = document.querySelector('.poster-lightbox');
  if (!dialog) return;
  const preview = dialog.querySelector('img');
  document.querySelectorAll('.image-open').forEach((button) => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      preview.src = image.src;
      preview.alt = image.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) dialog.close();
  });
})();
