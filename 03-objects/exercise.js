
// 03-objects — your work goes in this file.
// A product looks like: { id: 1, name: "Notebook", price: 45, inStock: true }

// The name of a product.
export function productName(product) {
  return product.name;
}

// Reads whichever field it is asked for (the key is in a variable).
export function getField(product, field) {
  return product[field];
}

// The city a student lives in: student.address.city
export function studentCity(student) {
  return student.address.city;
}

// "Notebook costs 45 EGP"
export function summarize(product) {
  const { name, price } = product;
  return `${name} costs ${price} EGP`;
}

// A NEW product with a different price (the original does not change).
export function withPrice(product, newPrice) {
  return { ...product, price: newPrice };
}