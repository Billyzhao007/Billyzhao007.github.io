// Loaded synchronously in <head>: applies the theme before first paint, then
// wires the header toggle. A saved choice wins; otherwise follow the system.
{
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  const apply = (theme) => {
    if (theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    themeColor?.setAttribute(
      "content",
      theme === "dark" ? "#16181b" : "#ffffff",
    );
  };

  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    // Storage unavailable (privacy mode): follow the system.
  }
  const systemTheme = () => (systemDark.matches ? "dark" : "light");
  apply(saved ?? systemTheme());

  // Track system changes until the visitor picks a theme explicitly.
  systemDark.addEventListener("change", () => {
    if (saved) return;
    apply(systemTheme());
    document
      .querySelector(".theme-toggle")
      ?.setAttribute("aria-pressed", String(systemDark.matches));
  });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const sync = () =>
      button.setAttribute(
        "aria-pressed",
        String(root.dataset.theme === "dark"),
      );
    button.hidden = false;
    sync();
    button.addEventListener("click", () => {
      saved = root.dataset.theme === "dark" ? "light" : "dark";
      apply(saved);
      try {
        localStorage.setItem("theme", saved);
      } catch {
        // Choice lasts for this page view only.
      }
      sync();
    });
  });
}
