const screenImage = document.getElementById('screen');
const choices = document.querySelectorAll('button[data-file]');
for (const button of choices) {
  button.addEventListener('click', () => {
    screenImage.src = '/carstats/media/' + button.dataset.file + '.png';
    screenImage.alt = button.dataset.alt;
    for (const choice of choices) choice.setAttribute('aria-pressed', String(button === choice));
  });
}
