/* =============================================================
   CONCORD — sector.js
   Controller for individual sector pages.
   Reads the sector slug from data-sector on the projects grid,
   renders matching cards, and mounts the shared modal.
   ============================================================= */

(() => {
  const grid = document.getElementById('sectorProjects');
  if (!grid) return;

  const sector = grid.dataset.sector;
  const projects = CPH.byCategory(sector);

  // Update count pill
  const countEl = document.querySelector('[data-project-count]');
  if (countEl) countEl.textContent = projects.length;

  // Render cards
  if (projects.length === 0) {
    grid.innerHTML =
      '<div class="projects-empty"><p>Projects in this sector are coming soon.</p></div>';
  } else {
    grid.innerHTML = projects.map((p, i) => CPH.renderCard(p, i)).join('');
    CPH.bindCards(grid);
  }

  // Mount the modal (project-data.js handles the rest)
  CPH.mountModal();

  // Adjacent sectors hover micro-interaction (radial highlight)
  document.querySelectorAll('.adjacent-card').forEach((c) => {
    c.addEventListener('click', (e) => {
      const href = c.dataset.href;
      if (href) window.location.href = href;
    });
  });
})();
