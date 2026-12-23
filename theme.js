const themeRoot = document.documentElement;
const themeKey = 'nexus-site-theme';

function readTheme() {
  try {
    return localStorage.getItem(themeKey) === 'dark';
  } catch {
    return false;
  }
}

themeRoot.classList.toggle('dark', readTheme());
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme');
  function applyTheme(dark) {
    themeRoot.classList.toggle('dark', dark);
    button.title = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
    button.setAttribute('aria-label', button.title);
  }
  applyTheme(themeRoot.classList.contains('dark'));
  button.addEventListener('click', () => {
    const dark = !themeRoot.classList.contains('dark');
    applyTheme(dark);
    try {
      localStorage.setItem(themeKey, dark ? 'dark' : 'light');
    } catch {
      // При отключённом хранилище тема действует на текущей странице.
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyTheme(readTheme());
  });
  window.addEventListener('storage', event => {
    if (event.key === themeKey) applyTheme(readTheme());
  });
});
