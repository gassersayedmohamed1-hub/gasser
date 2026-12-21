
// Checkpoint A — 
import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Every order from the database.
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// 2. Only orders from Giza that are cancelled.
export function myOrders(orders) {
  return orders.filter((order) => order.city === "Giza" && order.status === "cancelled");
}

// 3. Total revenue: price * quantity for every order, added up.
export function summarize(orders) {
  return orders.reduce((total, order) => total + order.price * order.quantity, 0);
}

// 4. "Stapler x3 ordered by Laila Hosny", or "Missing order: 9999".
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);
    return `${order.item} x${order.quantity} ordered by ${order.student}`;
  } catch (error) {
    return `Missing order: ${id}`;
  }
}

// 5. JSON text keeping only item and price from each order.
export function toJsonLines(orders) {
  const smaller = orders.map((order) => ({ item: order.item, price: order.price }));
  return JSON.stringify(smaller);
}