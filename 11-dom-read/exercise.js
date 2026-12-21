
// 11-dom-read — your work goes in this file.

// The text of the page's main heading.
export function pageHeading() {
  return document.querySelector("h1").textContent;
}

// How many product cards are on the page.
export function productCount() {
  return document.querySelectorAll(".card").length;
}

// The name in every card, in order.
export function productNames() {
  const cards = Array.from(document.querySelectorAll(".card"));
  return cards.map((card) => card.querySelector("h3").textContent);
}

// The price text on the card with that name, or null.
export function priceOf(name) {
  const cards = Array.from(document.querySelectorAll(".card"));
  const card = cards.find((card) => card.querySelector("h3").textContent === name);
  if (!card) {
    return null;
  }
  return card.querySelector(".price").textContent;
}

// Names of the cards that have the class "sold-out".
export function soldOutNames() {
  const cards = Array.from(document.querySelectorAll(".card.sold-out"));
  return cards.map((card) => card.querySelector("h3").textContent);
}