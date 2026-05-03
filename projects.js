/* =============================================================
   CONCORD — projects.js
   Master Projects page controller.
   Filter pills + URL sync. Cards + modal handled by project-data.js.
   ============================================================= */

(() => {
  const grid = document.getElementById('projectsGrid');
  const empty = document.getElementById('projectsEmpty');
  const pills = document.querySelectorAll('.filter-pill');

  // Counts on pills
  pills.forEach((p) => {
    const cat = p.dataset.cat;
    const count = CPH.byCategory(cat).length;
    const el = p.querySelector('.count');
    if (el) el.textContent = count;
  });

  function render(cat = 'all') {
    const list = CPH.byCategory(cat);
    grid.innerHTML = list.map((p, i) => CPH.renderCard(p, i)).join('');
    empty.hidden = list.length > 0;
    CPH.bindCards(grid);
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      if (pill.classList.contains('active')) return;
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const cards = grid.querySelectorAll('.project-card');
      cards.forEach((c) => c.classList.add('leaving'));

      const cat = pill.dataset.cat;
      const url = new URL(window.location);
      if (cat === 'all') url.searchParams.delete('cat');
      else url.searchParams.set('cat', cat);
      window.history.replaceState({}, '', url);

      setTimeout(() => render(cat), 280);
    });
  });

  // Initial render
  const urlCat = new URLSearchParams(window.location.search).get('cat');
  if (urlCat) {
    const target = document.querySelector(`.filter-pill[data-cat="${urlCat}"]`);
    if (target) {
      pills.forEach((p) => p.classList.remove('active'));
      target.classList.add('active');
      render(urlCat);
    } else {
      render();
    }
  } else {
    render();
  }

  // Mount the (already-baked-in) modal so its behaviour binds
  CPH.mountModal();
})();
