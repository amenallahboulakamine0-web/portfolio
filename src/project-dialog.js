// One dialog for all cards. The URL fragment also lets the skills and alternance
// pages open a specific case study directly.
(function () {
  'use strict';
  const dialog = document.querySelector('#project-dialog');
  const projects = window.PortfolioData.projects.items;
  const {escape, tags, link} = window.PortfolioView;
  const tabList = dialog.querySelector('[role=tablist]');
  const tabs = Array.from(tabList.querySelectorAll('[role=tab]'));
  const panels = Array.from(dialog.querySelectorAll('[role=tabpanel]'));
  let returnTo = null;

  function selectTab(selected, focus = false) {
    tabs.forEach((tab, index) => {
      const current = tab === selected;
      tab.setAttribute('aria-selected', String(current));
      tab.tabIndex = current ? 0 : -1;
      panels[index].hidden = !current;
    });
    if (focus) selected.focus();
  }

  const paragraph = (label, text) => `<div class="case-paragraph"><h3>${label}</h3><p>${escape(text)}</p></div>`;
  function sample(example) {
    if (!example) return '';
    return `<details class="case-sample"><summary>${escape(example.title)}</summary>
      <pre><code>${escape(example.text)}</code></pre></details>`;
  }

  function openProject(project, trigger) {
    if (!project) return;
    returnTo = trigger || document.querySelector(`[data-open-project="${project.id}"]`);
    const {overview, technical} = project;
    dialog.dataset.project = project.id;
    dialog.querySelector('.case-art').src = window.PortfolioRoutes.asset(project.image.src);
    dialog.querySelector('.case-context').textContent = project.context;
    dialog.querySelector('#case-title').textContent = project.title;
    dialog.querySelector('.case-tags').innerHTML = tags(project.tags);
    panels[0].innerHTML =
      paragraph('Le besoin', overview.problem) +
      paragraph('Ce que j’ai construit', overview.built) +
      paragraph('À essayer', overview.tryIt);
    panels[1].innerHTML =
      paragraph('Fonctionnement', technical.operation) +
      paragraph('Choix d’implémentation', technical.decision) +
      paragraph('Difficulté', technical.challenge) +
      paragraph('Vérification', technical.verify) + sample(project.example);
    dialog.querySelector('.case-links').innerHTML = project.links.map(item => link(item)).join('');
    dialog.querySelector('.case-evidence').textContent = project.evidence || '';
    selectTab(tabs[0]);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.case-scroll').scrollTop = 0;
    tabs[0].focus({preventScroll:true});
  }

  const findProject = id => projects.find(project => project.id === id);
  const fromHash = () => {
    if (location.hash.startsWith('#projet-')) openProject(findProject(location.hash.slice(8)));
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-open-project]');
    if (button) return openProject(findProject(button.dataset.openProject), button);
    const proof = event.target.closest('a[href*="#projet-"]');
    if (proof && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const project = findProject(proof.hash.slice(8));
      if (project) {
        event.preventDefault();
        openProject(project, proof);
      }
    }
  });
  tabList.addEventListener('click', event => {
    const tab = event.target.closest('[role=tab]');
    if (tab) selectTab(tab);
  });
  tabList.addEventListener('keydown', event => {
    const index = tabs.indexOf(document.activeElement);
    const keys = {ArrowRight:(index + 1) % tabs.length, ArrowLeft:(index - 1 + tabs.length) % tabs.length, Home:0, End:tabs.length - 1};
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    selectTab(tabs[keys[event.key]], true);
  });
  dialog.querySelector('.case-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (location.hash.startsWith('#projet-')) history.replaceState(null, '', '#projects');
    returnTo?.focus({preventScroll:true});
  });
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
