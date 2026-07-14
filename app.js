(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';

  const accentByCategory = {
    industrial: '#0f766e',
    ai: '#2563eb',
    spatial: '#d94b2b',
    devices: '#e3b32d',
    tools: '#9a6e18'
  };

  const grid = document.querySelector('[data-project-grid]');
  const dialog = document.querySelector('#project-dialog');
  const closeButton = dialog.querySelector('[data-dialog-close]');
  let focusReturn = null;

  function icon(name) {
    return `<i data-lucide="${name}" aria-hidden="true"></i>`;
  }

  function projectArt(project) {
    if (project.media) {
      return `<img src="${project.media}" alt="" width="900" height="600">`;
    }

    if (project.visual === 'agents') {
      return `
        <div class="project-art agent-art" aria-hidden="true">
          <div class="agent-rail"></div>
          <div class="agent-node">Source signals</div>
          <div class="agent-node">Task state</div>
          <div class="agent-node">Durable worker</div>
          <div class="agent-node">Human gate</div>
          <div class="agent-signal"></div>
        </div>`;
    }

    if (project.visual === 'photos') {
      return `
        <div class="project-art photos-art" aria-hidden="true">
          <div class="photo-frame photo-frame-one"></div>
          <div class="photo-frame photo-frame-two"></div>
          <div class="match-line"></div>
          <span class="match-score">dHash / 04</span>
        </div>`;
    }

    if (project.visual === 'budget') {
      return `
        <div class="project-art budget-art" aria-hidden="true">
          <div class="budget-row"><span></span><strong>GROCERIES</strong><b>92%</b></div>
          <div class="budget-row"><span></span><strong>TRANSPORT</strong><b>87%</b></div>
          <div class="budget-row"><span></span><strong>REVIEW</strong><b>04</b></div>
        </div>`;
    }

    if (project.visual === 'cockpit') {
      return `
        <div class="project-art cockpit-art" aria-hidden="true">
          <div class="cockpit-sidebar"><span></span><span></span><span></span></div>
          <div class="cockpit-terminal"><b>&gt;_</b><span></span><span></span><span></span></div>
          <div class="cockpit-status">3 ACTIVE / 1 IDLE</div>
        </div>`;
    }

    if (project.visual === 'flashcards') {
      return `
        <div class="project-art flashcards-art" aria-hidden="true">
          <div class="study-card study-card-back">PostgreSQL</div>
          <div class="study-card study-card-front">What database backs the product?</div>
          <div class="study-progress"><span></span></div>
        </div>`;
    }

    return `
      <div class="project-art control-art" aria-hidden="true">
        <div class="control-panel">
          ${Array.from({ length: 6 }, () => '<span class="control-light"></span>').join('')}
        </div>
        <div class="control-switches">
          <span class="control-switch"></span>
          <span class="control-switch"></span>
          <span class="control-switch"></span>
          <span class="control-switch"></span>
        </div>
      </div>`;
  }

  function renderProjects() {
    grid.innerHTML = projects.map((project, index) => {
      const accent = accentByCategory[project.categories[0]] || '#0f766e';
      return `
        <article class="project-card" id="project-${project.id}" data-project-card data-categories="${project.categories.join(' ')}" style="--project-accent: ${accent}">
          <div class="project-media">${projectArt(project)}</div>
          <div class="project-card-content">
            <div class="project-index">
              <span>${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span>
              <span>${project.eyebrow}</span>
            </div>
            <h3>${project.title}</h3>
            <p class="project-summary">${project.summary}</p>
            <p class="project-outcome">${project.outcome}</p>
            <div class="project-card-footer">
              <p class="project-tech">${project.technology.slice(0, 4).join(' / ')}</p>
              <button class="project-open" type="button" data-project-open="${project.id}" aria-label="View ${project.title} details">
                ${icon('move-up-right')}
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function setDialogField(selector, value) {
    dialog.querySelector(selector).textContent = value;
  }

  function openProject(projectId, trigger = document.activeElement) {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    focusReturn = trigger;
    setDialogField('[data-dialog-eyebrow]', project.eyebrow);
    setDialogField('[data-dialog-title]', project.title);
    setDialogField('[data-dialog-summary]', project.summary);
    setDialogField('[data-dialog-challenge]', project.challenge);
    setDialogField('[data-dialog-architecture]', project.architecture);
    setDialogField('[data-dialog-ownership]', project.ownership);
    setDialogField('[data-dialog-evidence]', project.evidence);

    const technology = dialog.querySelector('[data-dialog-technology]');
    technology.innerHTML = project.technology.map((item) => `<span>${item}</span>`).join('');

    const link = dialog.querySelector('[data-dialog-link]');
    if (project.link) {
      link.href = project.link;
      link.hidden = false;
      setDialogField('[data-dialog-link-label]', project.linkLabel);
    } else {
      link.hidden = true;
      link.removeAttribute('href');
    }

    dialog.showModal();
    closeButton.focus();
    window.lucide?.createIcons();
  }

  window.openPortfolioProject = openProject;

  function applyFilter(filter) {
    grid.classList.toggle('is-filtered', filter !== 'all');
    document.querySelectorAll('[data-project-card]').forEach((card) => {
      const categories = card.dataset.categories.split(' ');
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  }

  renderProjects();

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach((item) => {
        const isActive = item === button;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      applyFilter(button.dataset.filter);
    });
  });

  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-project-open]');
    if (trigger) openProject(trigger.dataset.projectOpen, trigger);
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (focusReturn instanceof HTMLElement) focusReturn.focus();
  });

  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
  window.lucide?.createIcons();
})();
