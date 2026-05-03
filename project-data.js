/* =============================================================
   CONCORD — project-data.js
   Shared project dataset + modal carousel logic.
   Used by projects.html and all sector-*.html pages.

   Public API exposed via window.CPH:
     CPH.projects               -> full project array
     CPH.byCategory(cat)        -> filter helper
     CPH.openProject(id)        -> opens the modal for a given project id
     CPH.renderCard(p, i)       -> returns HTML string for a project card
     CPH.bindCards(rootEl)      -> binds click handlers within a container
     CPH.mountModal()           -> ensures modal markup exists in DOM
   ============================================================= */

(() => {
  /* ---------- DATA ---------- */
  const PROJECTS = [
    // ===== COMMERCIAL OFFICE =====
    {
      id: 'yonge-eglinton-tower',
      cat: 'commercial-office',
      catLabel: 'Commercial Office',
      name: 'Yonge & Eglinton Tower',
      client: 'RioCan REIT',
      location: 'Toronto, ON',
      scope: '32-storey mechanical fit-out',
      description:
        'Full mechanical scope across a 32-storey commercial tower at the heart of Midtown Toronto — including domestic water, sanitary, storm, and integrated HVAC distribution. Delivered in coordination with the structural and architectural teams over 22 months.',
      cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'liberty-village-studios',
      cat: 'commercial-office',
      catLabel: 'Commercial Office',
      name: 'Liberty Village Creative Studios',
      client: 'Allied Properties REIT',
      location: 'Toronto, ON',
      scope: 'Heritage office conversion',
      description:
        'Sensitive mechanical retrofit of a heritage industrial building converted to creative-class office space. Carefully threaded modern services through preserved exposed-brick and timber-truss interiors.',
      cover: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'bloor-medical-centre',
      cat: 'commercial-office',
      catLabel: 'Commercial Office',
      name: 'Bloor West Medical Centre',
      client: 'Trinity Development Group',
      location: 'Toronto, ON',
      scope: 'Medical office mechanical',
      description:
        'Multi-tenant medical office building featuring isolated medical-gas distribution, dedicated exhaust for clinical suites, and high-capacity domestic-hot recirculation systems for surgical and dental tenants.',
      cover: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1600&q=85'
      ]
    },

    // ===== DESIGN BUILD =====
    {
      id: 'etobicoke-industrial-park',
      cat: 'design-build',
      catLabel: 'Design Build',
      name: 'Etobicoke Industrial Park',
      client: 'Pure Industrial REIT',
      location: 'Etobicoke, ON',
      scope: 'Full design-build mechanical',
      description:
        'End-to-end design-build engagement for a 480,000 sq ft logistics complex. From schematic design through fabrication and commissioning, our team delivered the entire mechanical scope as a single accountable contract.',
      cover: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'mississauga-tech-campus',
      cat: 'design-build',
      catLabel: 'Design Build',
      name: 'Mississauga Tech Campus',
      client: 'Confidential Tech Tenant',
      location: 'Mississauga, ON',
      scope: 'Lab + office design-build',
      description:
        'Integrated mechanical scope for a 220,000 sq ft research and office campus, including high-purity process water, redundant chilled-water distribution, and dedicated outdoor air systems for laboratory zones.',
      cover: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1581094488379-6a92dc79b6da?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'vaughan-fulfillment-centre',
      cat: 'design-build',
      catLabel: 'Design Build',
      name: 'Vaughan Fulfillment Centre',
      client: 'Triovest',
      location: 'Vaughan, ON',
      scope: '650,000 sq ft warehouse',
      description:
        'Aggressive 14-month design-build delivery of mechanical infrastructure for a major last-mile fulfillment centre. Included high-volume make-up air, radiant tube heating, and a complete sanitary lift-station system.',
      cover: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1600&q=85'
      ]
    },

    // ===== INSTITUTIONAL =====
    {
      id: 'north-york-school-renovation',
      cat: 'institutional',
      catLabel: 'Institutional',
      name: 'North York School Board Renovation',
      client: 'Toronto District School Board',
      location: 'North York, ON',
      scope: 'Multi-school mechanical retrofit',
      description:
        'Phased mechanical retrofit across four schools while maintaining full occupancy during the academic year. Replaced legacy steam systems with high-efficiency hydronic distribution, modernized DHW, and upgraded accessible washroom plumbing.',
      cover: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'humber-athletic-complex',
      cat: 'institutional',
      catLabel: 'Institutional',
      name: 'Humber College Athletic Complex',
      client: 'Humber College',
      location: 'Etobicoke, ON',
      scope: 'Aquatic + fitness mechanical',
      description:
        'Specialty mechanical scope for a competition-grade aquatic centre and fitness facility. Included pool filtration plant, dehumidification, locker-room plumbing, and high-volume domestic hot water for 800+ daily users.',
      cover: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'mackenzie-health',
      cat: 'institutional',
      catLabel: 'Institutional',
      name: 'Mackenzie Health Diagnostic Wing',
      client: 'Mackenzie Health',
      location: 'Vaughan, ON',
      scope: 'Healthcare mechanical addition',
      description:
        'Three-storey diagnostic imaging wing requiring strict pressure-relationship control, isolated medical-gas, and code-compliant infection-control measures throughout construction adjacent to active hospital operations.',
      cover: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1600&q=85'
      ]
    },

    // ===== DEALERSHIPS =====
    {
      id: 'mercedes-benz-downtown',
      cat: 'dealerships',
      catLabel: 'Dealerships',
      name: 'Mercedes-Benz Downtown Toronto',
      client: 'Mercedes-Benz Canada',
      location: 'Toronto, ON',
      scope: 'Showroom + service bay',
      description:
        'Flagship dealership rebuild including OEM-spec service bays with integrated trench drains, oil-water separators, compressed-air distribution, and showroom-floor radiant heating to brand standard.',
      cover: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'bmw-vaughan',
      cat: 'dealerships',
      catLabel: 'Dealerships',
      name: 'BMW Vaughan',
      client: 'Pfaff Automotive Partners',
      location: 'Vaughan, ON',
      scope: 'New-build dealership',
      description:
        'Ground-up mechanical scope for a 60,000 sq ft BMW dealership, with dedicated EV-prep service bays, customer-lounge HVAC zoning, and full radiant slab heating throughout the showroom and delivery bays.',
      cover: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'ford-heavy-truck',
      cat: 'dealerships',
      catLabel: 'Dealerships',
      name: 'Ford Heavy Truck Centre',
      client: 'Donway Ford',
      location: 'Toronto, ON',
      scope: 'Heavy-vehicle service facility',
      description:
        'Specialized service facility for Class 6–8 commercial vehicles. Required oversized trench drains, dual oil-water interceptors, high-volume compressed air, and dedicated diesel exhaust extraction at every bay.',
      cover: 'https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1600&q=85'
      ]
    },

    // ===== RETAIL & RECREATION =====
    {
      id: 'square-one-expansion',
      cat: 'retail-recreation',
      catLabel: 'Retail & Recreation',
      name: 'Square One Shopping Centre Expansion',
      client: 'Oxford Properties',
      location: 'Mississauga, ON',
      scope: 'Mall expansion mechanical',
      description:
        "Tenant-coordination-heavy expansion of one of Canada's largest shopping centres. Delivered base-building mechanical and dozens of tenant fit-outs against a fixed grand-opening date.",
      cover: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1567449303078-57ad995bd17f?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'maple-leaf-sports',
      cat: 'retail-recreation',
      catLabel: 'Retail & Recreation',
      name: 'Maple Leaf Sports Training Facility',
      client: 'MLSE',
      location: 'Toronto, ON',
      scope: 'Pro-team training centre',
      description:
        'Elite-athlete training facility including hydrotherapy pools, ice resurfacing infrastructure, locker plumbing, and dedicated air handling for high-performance training environments.',
      cover: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    {
      id: 'yorkdale-flagship',
      cat: 'retail-recreation',
      catLabel: 'Retail & Recreation',
      name: 'Yorkdale Flagship Tenant Build-out',
      client: 'Confidential Luxury Brand',
      location: 'Toronto, ON',
      scope: 'Luxury retail fit-out',
      description:
        "High-end retail fit-out within Yorkdale's luxury wing. Discreetly threaded all mechanical services through restricted ceiling space while meeting the brand's strict design standards.",
      cover: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80',
      images: [
        'https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1567449303078-57ad995bd17f?auto=format&fit=crop&w=1600&q=85'
      ]
    }
  ];

  /* ---------- Card template ---------- */
  function cardHTML(p, i) {
    return `
      <article class="project-card" data-id="${p.id}" data-cat="${p.cat}" style="animation-delay:${i * 60}ms">
        <div class="pc-cover">
          <span class="pc-tag">${p.catLabel}</span>
          <span class="pc-images-count">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            ${p.images.length}
          </span>
          <img src="${p.cover}" alt="${p.name}" loading="lazy">
        </div>
        <div class="pc-body">
          <h3 class="pc-title">${p.name}</h3>
          <div class="pc-meta">
            <span>${p.client}</span>
            <span class="sep"></span>
            <span>${p.location}</span>
          </div>
          <span class="pc-cta">View project</span>
        </div>
      </article>
    `;
  }

  /* ---------- Modal markup (injected on demand) ---------- */
  const MODAL_HTML = `
    <div class="modal" id="projectModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-backdrop" data-close></div>
      <div class="modal-shell" role="document">
        <button class="modal-close" data-close aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <line x1="6" y1="6" x2="18" y2="18"/>
            <line x1="18" y1="6" x2="6" y2="18"/>
          </svg>
        </button>
        <header class="modal-head">
          <div class="modal-cat" id="modalCat"></div>
          <h2 class="modal-title" id="modalTitle"></h2>
        </header>
        <div class="carousel" id="carousel">
          <div class="carousel-stage" id="carouselStage"></div>
          <button class="car-arrow car-prev" data-dir="-1" aria-label="Previous image">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="car-arrow car-next" data-dir="1" aria-label="Next image">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <div class="car-counter" id="carCounter">1 / 1</div>
        </div>
        <div class="thumbs-wrap">
          <div class="thumbs" id="thumbs"></div>
        </div>
        <div class="modal-meta">
          <div class="meta-cell">
            <div class="meta-label">Client</div>
            <div class="meta-value" id="metaClient"></div>
          </div>
          <div class="meta-cell">
            <div class="meta-label">Location</div>
            <div class="meta-value" id="metaLocation"></div>
          </div>
          <div class="meta-cell">
            <div class="meta-label">Scope</div>
            <div class="meta-value" id="metaScope"></div>
          </div>
        </div>
        <div class="modal-body" id="modalBody"></div>
      </div>
    </div>
  `;

  /* ---------- Modal state + behaviour ---------- */
  let modalEl, stage, thumbsEl, counter, titleEl, catEl, clientEl, locEl, scopeEl, bodyEl;
  let activeProject = null;
  let activeIdx = 0;
  let modalMounted = false;

  function mountModal() {
    if (modalMounted) return;
    if (document.getElementById('projectModal')) {
      // Already in DOM (projects.html bakes it in)
    } else {
      const wrap = document.createElement('div');
      wrap.innerHTML = MODAL_HTML;
      document.body.appendChild(wrap.firstElementChild);
    }
    modalEl = document.getElementById('projectModal');
    stage = document.getElementById('carouselStage');
    thumbsEl = document.getElementById('thumbs');
    counter = document.getElementById('carCounter');
    titleEl = document.getElementById('modalTitle');
    catEl = document.getElementById('modalCat');
    clientEl = document.getElementById('metaClient');
    locEl = document.getElementById('metaLocation');
    scopeEl = document.getElementById('metaScope');
    bodyEl = document.getElementById('modalBody');

    modalEl.querySelectorAll('.car-arrow').forEach((btn) => {
      btn.addEventListener('click', () => goTo(activeIdx + parseInt(btn.dataset.dir, 10)));
    });
    modalEl.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (!modalEl.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') goTo(activeIdx - 1);
      else if (e.key === 'ArrowRight') goTo(activeIdx + 1);
    });

    // Touch swipe
    const car = document.getElementById('carousel');
    let startX = 0,
      startY = 0,
      dx = 0,
      dy = 0,
      tracking = false;
    car.addEventListener(
      'touchstart',
      (e) => {
        const t = e.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        dx = 0;
        dy = 0;
        tracking = true;
      },
      { passive: true }
    );
    car.addEventListener(
      'touchmove',
      (e) => {
        if (!tracking) return;
        const t = e.touches[0];
        dx = t.clientX - startX;
        dy = t.clientY - startY;
      },
      { passive: true }
    );
    car.addEventListener('touchend', () => {
      if (!tracking) return;
      tracking = false;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        goTo(activeIdx + (dx < 0 ? 1 : -1));
      }
    });

    modalMounted = true;
  }

  function openProject(id) {
    mountModal();
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    activeProject = p;
    activeIdx = 0;

    catEl.textContent = p.catLabel;
    titleEl.textContent = p.name;
    clientEl.textContent = p.client;
    locEl.textContent = p.location;
    scopeEl.textContent = p.scope;
    bodyEl.textContent = p.description;

    stage.innerHTML = p.images
      .map(
        (src, i) => `
      <div class="car-slide ${i === 0 ? 'active' : ''}">
        <img src="${src}" alt="${p.name} — image ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}">
      </div>
    `
      )
      .join('');

    thumbsEl.innerHTML = p.images
      .map(
        (src, i) => `
      <button class="thumb ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Image ${i + 1}">
        <img src="${src}" alt="" loading="lazy">
      </button>
    `
      )
      .join('');

    thumbsEl.querySelectorAll('.thumb').forEach((t) => {
      t.addEventListener('click', () => goTo(parseInt(t.dataset.i, 10)));
    });

    counter.textContent = `1 / ${p.images.length}`;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      if (stage) stage.innerHTML = '';
      if (thumbsEl) thumbsEl.innerHTML = '';
      activeProject = null;
    }, 400);
  }

  function goTo(i) {
    if (!activeProject) return;
    const total = activeProject.images.length;
    activeIdx = ((i % total) + total) % total;

    stage.querySelectorAll('.car-slide').forEach((s, idx) => {
      s.classList.toggle('active', idx === activeIdx);
    });
    thumbsEl.querySelectorAll('.thumb').forEach((t, idx) => {
      t.classList.toggle('active', idx === activeIdx);
    });
    counter.textContent = `${activeIdx + 1} / ${total}`;
    const activeThumb = thumbsEl.querySelector('.thumb.active');
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }

  /* ---------- Helpers ---------- */
  function byCategory(cat) {
    if (!cat || cat === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.cat === cat);
  }

  function bindCards(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openProject(card.dataset.id));
    });
  }

  /* ---------- Public API ---------- */
  window.CPH = {
    projects: PROJECTS,
    byCategory,
    openProject,
    renderCard: cardHTML,
    bindCards,
    mountModal
  };
})();
