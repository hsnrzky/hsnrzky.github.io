(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('hrs_theme');
  } catch (error) {}

  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = stored === 'light' || stored === 'dark'
    ? stored
    : (systemDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);
})();
