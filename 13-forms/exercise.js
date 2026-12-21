
// 13-forms — your work goes in this file.

// The data lives here, in an ordinary array. The page is just a picture of it.
const items = [];

// Reads the two boxes: { name: "Pen", price: 15 }
export function readForm() {
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);
  return { name, price };
}

// Empties both boxes.
export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

// Draws one card per item, replacing whatever was there before.
export function renderList(items) {
  const list = document.querySelector("#list");
  list.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const priceText = document.createElement("p");
    priceText.classList.add("price");
    priceText.textContent = `${item.price} EGP`;

    card.append(heading, priceText);
    list.append(card);
  });
}

// Makes the form work when it is submitted.
export function wireForm() {
  const form = document.querySelector("#product-form");
  const error = document.querySelector("#error");

  form.addEventListener("submit", (event) => {
    // 1. Stop the page from reloading.
    event.preventDefault();

    // 2. Read the form.
    const { name, price } = readForm();

    // 3. No name? Show an error and stop.
    if (!name) {
      error.textContent = "Give the product a name.";
      return;
    }

    // 4. No price, or not more than 0? Show an error and stop.
    if (!(price > 0)) {
      error.textContent = "Give the product a price.";
      return;
    }

    // 5. All good: clear the error, save the item, redraw, empty the form.
    error.textContent = "";
    items.push({ name, price });
    renderList(items);
    clearForm();
  });
}

// Start it when the page opens in the browser.
// (The tests call wireForm themselves, so we skip it there: `process` only
// exists in Node, where the tests run, not in the browser.)
if (typeof process === "undefined") {
  wireForm();
}