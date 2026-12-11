(function () {
  'use strict';
  const data = window.PortfolioData;
  const {escape, asset, tags, link, capabilities} = window.PortfolioView;
  const list = values => `<ul>${values.map(value => `<li>${escape(value)}</li>`).join('')}</ul>`;
  const cvLink = label => `<a href="${asset(data.cv.href)}" download="${escape(data.cv.filename)}">${escape(label)}</a>`;

  function section(id, content) {
    const {title, subtitle} = data[id];
    document.querySelector(`#${id} > .container`).innerHTML = `
      <div class="section-title"><h2 id="${id}-title">${escape(title)}</h2><p>${escape(subtitle)}</p></div>
      ${content}`;
  }

  function projectCard(project) {
    const playLinks = project.links.filter(item => item.action);
    return `<article class="project-card" data-project="${escape(project.id)}">
      <div class="project-image">
        <img src="${asset(project.image.src)}" alt="${escape(project.image.alt)}" width="960" height="520" loading="lazy" decoding="async">
      </div>
      <div class="project-content">
        <p class="project-context">${escape(project.context)}</p>
        <h3 id="projet-${escape(project.id)}" tabindex="-1">${escape(project.title)}</h3>
        <div class="project-tech">${tags(project.tags)}</div>
        <p>${escape(project.description)}</p>
        <div class="project-actions">
          <button type="button" class="open-project" data-open-project="${escape(project.id)}" aria-haspopup="dialog"
            aria-label="Ouvrir le projet ${escape(project.title)}">Voir le projet</button>
          ${playLinks.map(item => link(item)).join('')}
        </div>
      </div></article>`;
  }

  const paths = {
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    social: '<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 10 7-4m-7 8 7 4"/>',
    linkedin: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7m4-7v7m0-4c0-4 6-4 6 0v4"/><circle cx="7" cy="7" r=".7"/>',
    github: '<path d="M9 21v-3c-3 1-4-1-5-3m11 6v-3c0-1-.3-2-1-2 4-.5 6-2 6-6 0-1-.4-2-1.3-3 .2-1 .1-2-.2-3-1.4 0-2.7.7-3.5 1a13 13 0 0 0-6 0C8 4.5 7 4 5.5 4c-.5.9-.5 2-.3 3C4.3 8 4 9 4 10c0 4 2 5.5 6 6-.7.4-1 1-1 2"/>'
  };
  function icon(name) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  }
  function contactGroup(symbol, label, content) {
    return `<div class="contact-item"><span class="contact-icon">${icon(symbol)}</span>
      <div class="contact-details"><h3>${label}</h3>${content}</div></div>`;
  }
  const socialLinks = data.contact.links.map(item =>
    link(item, icon(item.profileKey) + ' ' + escape(item.label))).join('');

  document.querySelector('#profile-content').innerHTML = `
    <img src="${asset(data.profile.portrait)}" alt="${escape(data.profile.name)}" class="profile" width="180" height="180">
    <h1>${escape(data.profile.name)}</h1><p class="tagline">${escape(data.profile.tagline)}</p>
    <div class="cta-container"><a href="${asset('internship.html')}" class="stage-cta">${escape(data.recruitment.cta)}</a></div>
    <div class="header-badges">${data.skills.featured.map(skill =>
      `<a class="badge" href="#${escape(skill.anchor)}">${escape(skill.label)}</a>`).join('')}</div>
    <div class="header-links">${data.profile.links.map(item => item.type === 'cv' ? cvLink(item.label) : link(item)).join('')}</div>`;

  section('about', `<div class="about-content"><div class="about-text">
    <h3>${escape(data.about.heading)}</h3>
    ${data.about.paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}
    <a href="#contact" class="btn">Me contacter</a></div></div>`);

  section('experience', data.experience.items.map(item => `
    <article class="experience-card"><div class="experience-meta">${escape(item.meta)}</div>
      <h3 id="${escape(item.anchor)}" tabindex="-1">${escape(item.title)}</h3><p>${escape(item.summary)}</p>
      <div class="project-tech">${tags(item.tags)}</div>${list(item.achievements)}
    </article>`).join(''));

  section('skills', capabilities() + `<div class="skills-grid-wrapper">${data.skills.groups.map(group => `
    <div class="skill-group"><h3>${escape(group.title)}</h3><div class="skill-grid">${group.items.map(item => `
      <div class="skill-card"><img src="${asset(item.icon)}" class="skill-icon" alt="" width="30" height="30" loading="lazy">
        <span>${escape(item.label)}</span></div>`).join('')}</div></div>`).join('')}</div>`);

  section('projects', `<div class="projects-container">${data.projects.items.map(projectCard).join('')}</div>`);
  section('certificates', `<div class="certificates-container">${data.certificates.items.map(item => `
    <article class="certificate-card"><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>
      <img src="${asset(item.image)}" alt="${escape(item.title)}" class="certificate-image" width="300" height="210" loading="lazy">
      <div class="certificate-link">${link(item.link)}</div></article>`).join('')}</div>`);
  section('contact', `<div class="contact-info">
    ${contactGroup('pin','Localisation',link({label:data.recruitment.location, href:data.contact.map}))}
    ${contactGroup('mail','E-mail',link({label:data.profile.email, href:'mailto:' + data.profile.email}, escape(data.profile.email).replace('@', '<wbr>@')))}
    ${contactGroup('social','Réseaux sociaux',`<div class="contact-social-links">${socialLinks}</div>`)}
  </div>`);

  document.querySelectorAll('[data-portfolio-cv]').forEach(anchor => {
    anchor.href = window.PortfolioRoutes.asset(data.cv.href);
    anchor.download = data.cv.filename;
  });
  document.querySelectorAll('[data-portfolio-contact]').forEach(anchor => { anchor.href = 'mailto:' + data.profile.email; });
})();
