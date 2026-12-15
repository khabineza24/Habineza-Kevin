(() => {
  "use strict";
  if (document.querySelector(".kv-enhance-controls")) return;

  const progress = document.createElement("div");
  progress.className = "kv-reading-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  const controls = document.createElement("div");
  controls.className = "kv-enhance-controls";
  controls.innerHTML = `
    <button class="kv-enhance-btn" type="button" id="kvThemeToggle" aria-label="Toggle light and dark theme" title="Toggle theme">◐</button>
    <button class="kv-enhance-btn" type="button" id="kvTopButton" aria-label="Back to top" title="Back to top">↑</button>`;
  document.body.appendChild(controls);

  const themeButton = document.getElementById("kvThemeToggle");
  const topButton = document.getElementById("kvTopButton");

  // The preference is kept only in this browser, and does not affect page content.
  try {
    if (localStorage.getItem("kv-theme") === "light") document.documentElement.classList.add("kv-light-mode");
  } catch (_) {}

  themeButton.addEventListener("click", () => {
    const light = document.documentElement.classList.toggle("kv-light-mode");
    try { localStorage.setItem("kv-theme", light ? "light" : "dark"); } catch (_) {}
    themeButton.textContent = light ? "☀" : "◐";
  });
  themeButton.textContent = document.documentElement.classList.contains("kv-light-mode") ? "☀" : "◐";

  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    topButton.style.opacity = window.scrollY > 350 ? "1" : ".55";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
})();