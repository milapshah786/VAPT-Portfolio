"use strict";
const group = document.querySelector(".filters");
if (group) {
  const buttons = [...group.querySelectorAll("button[data-filter]")];
  const cards = [...document.querySelectorAll("#brief-grid article[data-group]")];
  for (const button of buttons) button.addEventListener("click", () => {
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
    for (const card of cards) card.hidden = button.dataset.filter !== "All" && card.dataset.group !== button.dataset.filter;
  });
}
