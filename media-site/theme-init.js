(() => {
  try {
    const saved = localStorage.getItem('hiitun-site-theme');
    const theme = saved === 'dark' || saved === 'light' ? saved : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#070b16' : '#f8fbff');
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
  } catch {
    document.documentElement.dataset.theme = 'light';
  }
})();
