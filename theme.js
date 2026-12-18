(() => {
  let theme;
  try {
    theme = localStorage.getItem("portfolio-theme");
  } catch {
    // Storage may be disabled.
  }
  if (theme === "dark" || theme === "light") {
    document.documentElement.dataset.theme = theme;
  }
})();
