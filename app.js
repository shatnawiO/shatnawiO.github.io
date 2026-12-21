document.querySelectorAll('article').forEach(a => {
  const info = a.querySelector('.info'), buttons = a.querySelectorAll('button');
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    info.textContent = b.dataset.info;
  }));
});
