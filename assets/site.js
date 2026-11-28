(() => {
  const themeKey = "kadarworks-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let themeButton;
  let preferredTheme;

  try {
    const storedTheme = window.localStorage.getItem(themeKey);
    if (storedTheme === "light" || storedTheme === "dark") preferredTheme = storedTheme;
  } catch {}

  function renderTheme() {
    const theme = preferredTheme ?? (systemTheme.matches ? "dark" : "light");
    root.dataset.theme = theme;
    themeColor.content = theme === "dark" ? "#111827" : "#f4f6fb";
    themeButton?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  renderTheme();
  systemTheme.addEventListener("change", renderTheme);

  document.addEventListener("DOMContentLoaded", () => {
    themeButton = document.getElementById("theme-toggle");
    renderTheme();
    themeButton.hidden = false;
    themeButton.addEventListener("click", () => {
      preferredTheme = root.dataset.theme === "dark" ? "light" : "dark";
      renderTheme();
      try {
        window.localStorage.setItem(themeKey, preferredTheme);
      } catch {}
    });

    const options = document.getElementById("gallery-options");
    const image = document.getElementById("gallery-image");
    const fullSize = document.getElementById("gallery-full-size");
    const status = document.getElementById("gallery-status");
    let selected = options.querySelector('[aria-current="true"]');

    options.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const option = event.target.closest("a[data-preview]");
      if (!option) return;
      event.preventDefault();
      if (selected === option) return;

      selected.removeAttribute("aria-current");
      selected = option;
      selected.setAttribute("aria-current", "true");
      image.src = selected.href;
      image.alt = selected.dataset.preview;
      fullSize.href = selected.href;
      status.textContent = `${selected.textContent} screenshot selected.`;
    });
  });
})();
