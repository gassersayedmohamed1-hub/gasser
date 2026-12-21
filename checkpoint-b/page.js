
// Checkpoint B — the behaviour of the page.
import { items } from "./items.js";

// Draws the items into #list, replacing whatever was there.
// Each one: <li class="row">Notebook - 45 EGP</li>
export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.innerHTML = "";

  list.forEach((item) => {
    const row = document.createElement("li");
    row.classList.add("row");
    row.textContent = `${item.name} - ${item.price} EGP`;
    listElement.append(row);
  });
}

// Only the bags.
export function matching() {
  return items.filter((item) => item.category === "bags");
}

// Draws everything now, and only the bags when the button is clicked.
export function start() {
  renderItems(items);

  document.querySelector("#shortlist").addEventListener("click", () => {
    renderItems(matching());
  });
}

// Start the page in the browser. (The tests call start() themselves, so we
// skip it there: `process` only exists in Node, where the tests run.)
if (typeof process === "undefined") {
  start();
}