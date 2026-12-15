(() => {
  "use strict";
  const filter = document.getElementById("journalFilter");
  const cards = [...document.querySelectorAll(".journal-card")];
  if (!filter) return;
  filter.addEventListener("change", () => {
    const topic = filter.value;
    cards.forEach(card => card.hidden = topic !== "all" && card.dataset.topic !== topic);
  });
})();