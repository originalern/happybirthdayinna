document.querySelectorAll('[data-gallery-image]').forEach((link) => {
  const image = link.querySelector('img');

  if (image) {
    link.href = image.src;
  }
});
