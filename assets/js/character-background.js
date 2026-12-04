document.querySelectorAll("[data-background-toggle]").forEach((toggle) => {
  const panel = toggle.closest("[data-character-panel]");
  const stats = panel.querySelector("[data-character-stats]");
  const background = panel.querySelector("[data-character-background]");

  toggle.addEventListener("click", () => {
    const showBackground = toggle.getAttribute("aria-pressed") !== "true";
    stats.hidden = showBackground;
    background.hidden = !showBackground;
    toggle.setAttribute("aria-pressed", String(showBackground));
    toggle.textContent = showBackground ? "Stats" : "Background";
  });
});
