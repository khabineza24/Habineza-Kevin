(() => {
  "use strict";
  // This page is intentionally content-first. Add new case-study articles in
  // project-details.html; no JavaScript setup is required.
  document.querySelectorAll(".case-card").forEach((card, index) => {
    card.setAttribute("aria-label", `Project case study ${index + 1}`);
  });
})();