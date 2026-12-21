


// "  notebook  " -> "NOTEBOOK"
export function shout(text) {
  return text.trim().toUpperCase();
}


export function initials(fullName) {
  return fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// Object -> JSON text
export function toJson(product) {
  return JSON.stringify(product);
}

// The name, or "Unknown student" if it is empty or missing.
export function displayName(student) {
  return student.name || "Unknown student";
}

// JSON text -> "Notebook costs 45 EGP"
export function summaryFromJson(jsonText) {
  const product = JSON.parse(jsonText);
  return `${product.name} costs ${product.price} EGP`;
}