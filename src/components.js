// Shared by the portfolio and the alternance page.
(function () {
  'use strict';
  const data = window.PortfolioData;
  const routes = window.PortfolioRoutes;
  const entities = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
  const asset = path => escape(routes.asset(path));
  const tags = values => values.map(value => `<span class="tech-tag">${escape(value)}</span>`).join('');

  function link(item, contents = escape(item.label)) {
    const href = item.profileKey ? data.profile[item.profileKey] : item.href;
    const url = new URL(href, routes.root);
    const external = /^https?:$/.test(url.protocol) && url.origin !== new URL(routes.root).origin;
    return `<a href="${escape(url.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${contents}</a>`;
  }

  function capabilities(portfolioPage = '') {
    return `<div class="capabilities">${data.skills.featured.map(skill => `
      <a class="capability" href="${portfolioPage}#${escape(skill.anchor)}">
        <img src="${asset(skill.icon)}" alt="" width="32" height="32">
        <strong>${escape(skill.label)}</strong>
        <span>${escape(skill.description)}</span>
        <b>${escape(skill.proof)}</b>
      </a>`).join('')}</div>`;
  }

  window.PortfolioView = {escape, asset, tags, link, capabilities};
})();
