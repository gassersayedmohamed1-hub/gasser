


// This import line pulls three things out of catalog.js.
import shopName, { products, formatEGP } from "./catalog.js";

// How many products the catalog has.
export function productCount() {
  return products.length;
}

// "45 EGP", using the imported formatEGP function.
export function priceTag(product) {
  return formatEGP(product.price);
}

// "GIU Campus Store catalog"
export function shopHeading() {
  return `${shopName} catalog`;
}