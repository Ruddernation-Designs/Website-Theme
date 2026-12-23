/* Ruddernation Designs — theme preference and accessible theme switcher */
(function () {
  'use strict';
  var storageKey = 'ruddernation-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function validTheme(value) {
    return value === 'light' || value === 'dark';
  }

  function getPreference() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (validTheme(saved)) return saved;
    } catch (error) {
      /* Storage may be unavailable; fall back to the system preference. */
    }
    return media && media.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    var button = document.getElementById('theme-toggle');
    if (button) {
      var dark = theme === 'dark';
      button.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
      button.setAttribute('aria-pressed', String(dark));
      button.innerHTML = dark
        ? '<span aria-hidden="true">☀</span><span class="theme-toggle-label">Light mode</span>'
        : '<span aria-hidden="true">☾</span><span class="theme-toggle-label">Dark mode</span>';
    }
  }

  function saveTheme(theme) {
    try { localStorage.setItem(storageKey, theme); } catch (error) { /* Continue for this session. */ }
    applyTheme(theme);
  }

  applyTheme(getPreference());

  function addToggle() {
    if (document.getElementById('theme-toggle')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'theme-toggle';
    button.className = 'theme-toggle';
    button.addEventListener('click', function () {
      saveTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
    document.body.appendChild(button);
    applyTheme(root.getAttribute('data-theme') || getPreference());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addToggle);
  } else {
    addToggle();
  }

  if (media) {
    var onSystemThemeChange = function (event) {
      var saved = null;
      try { saved = localStorage.getItem(storageKey); } catch (error) { /* Ignore. */ }
      if (!validTheme(saved)) applyTheme(event.matches ? 'dark' : 'light');
    };
    if (media.addEventListener) media.addEventListener('change', onSystemThemeChange);
    else if (media.addListener) media.addListener(onSystemThemeChange);
  }
}());
