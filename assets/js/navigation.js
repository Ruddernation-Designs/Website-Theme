/* Ruddernation Designs — accessible mobile navigation enhancements */
(function () {
  'use strict';

  function initialiseNavigation() {
    var body = document.body;
    var toggle = document.querySelector('#navButton .toggle');
    var panel = document.getElementById('navPanel');
    if (!toggle || !panel) return;

    toggle.setAttribute('role', 'button');
    toggle.setAttribute('aria-controls', 'navPanel');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');

    var panelNav = panel.querySelector('nav');
    if (panelNav) panelNav.setAttribute('aria-label', 'Mobile navigation');

    function syncState() {
      var expanded = body.classList.contains('navPanel-visible');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', expanded ? 'Close navigation menu' : 'Open navigation menu');
      if (expanded) {
        window.setTimeout(function () {
          var firstLink = panel.querySelector('a.link');
          if (firstLink) firstLink.focus();
        }, 80);
      }
    }

    var observer = new MutationObserver(syncState);
    observer.observe(body, { attributes: true, attributeFilter: ['class'] });

    toggle.addEventListener('click', function () {
      window.setTimeout(syncState, 20);
    });

    panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        window.setTimeout(function () {
          if (!body.classList.contains('navPanel-visible')) toggle.focus();
          syncState();
        }, 30);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && body.classList.contains('navPanel-visible')) {
        toggle.click();
        toggle.focus();
      }
    });

    syncState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseNavigation);
  } else {
    initialiseNavigation();
  }
}());
