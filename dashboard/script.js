const templateCards = document.querySelectorAll('.template-card');

templateCards.forEach(card => {
  card.addEventListener('click', () => {
    const template = card.dataset.template;

    // For now, we'll just launch the platformer template directly.
    // In a real application, you would dynamically load the correct game.js file.
    if (template === 'platformer') {
      window.location.href = '../index.html';
    } else {
      alert(`The "${template}" template is not yet implemented.`);
    }
  });
});
