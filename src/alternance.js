(function () {
  'use strict';
  const {profile, cv, recruitment} = window.PortfolioData;
  document.querySelector('#work-schedule').textContent = recruitment.schedule;
  document.querySelector('#alternance-capabilities').innerHTML = window.PortfolioView.capabilities('index.html');
  document.querySelectorAll('[data-portfolio-contact]').forEach(anchor => {
    anchor.href = 'mailto:' + profile.email;
  });
  document.querySelectorAll('[data-portfolio-cv]').forEach(anchor => {
    anchor.href = window.PortfolioRoutes.asset(cv.href);
    anchor.download = cv.filename;
  });
})();
