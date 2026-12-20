(() => {
  const tools = document.querySelector('.journal-tools');
  if (!tools) return;
  const buttons = [...tools.querySelectorAll('[data-category]')];
  const cards = [...document.querySelectorAll('[data-story-category]')];
  const count = tools.querySelector('.journal-count');
  function select(category) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    let visible = 0;
    cards.forEach(card => {
      const show = category === 'all' || card.dataset.storyCategory === category;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = visible + (visible === 1 ? ' story' : ' stories');
  }
  tools.hidden = false;
  tools.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (button) select(button.dataset.category);
  });
  select('all');
})();
