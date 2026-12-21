
// 04-arrays — your work goes in this file.
// A product looks like: { id: 1, name: "Notebook", price: 45, inStock: true }

// One name per product, same order.
export function productNames(products) {
  return products.map((product) => product.name);
}

// Only the products that cost LESS than maxPrice.
export function cheaperThan(products, maxPrice) {
  return products.filter((product) => product.price < maxPrice);
}

// The one product with this id, or undefined.
export function findById(products, id) {
  return products.find((product) => product.id === id);
}

// Adds up every price (0 for an empty list).
export function totalPrice(products) {
  return products.reduce((sum, product) => sum + product.price, 0);
}

// Names of the products that are in stock.
export function inStockNames(products) {
  return products.filter((product) => product.inStock).map((product) => product.name);
}