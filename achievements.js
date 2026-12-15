(() => {
  "use strict";
  document.querySelectorAll("[data-placeholder-link]").forEach(link => {
    link.addEventListener("click", event => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this placeholder with the real certificate or evidence link.");
      }
    });
  });
})();