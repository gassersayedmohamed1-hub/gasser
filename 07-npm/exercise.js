
// 07-npm — your work goes in this file, and in package.json.

import dayjs from "dayjs";

// "2026-03-15" -> "15/03/2026"
export function formatDate(dateString) {
  return dayjs(dateString).format("DD/MM/YYYY");
}

// "2026-03-15" -> 2026 (a number)
export function yearOf(dateString) {
  return dayjs(dateString).year();
}

// addDays("2026-03-15", 14) -> "2026-03-29"
export function addDays(dateString, days) {
  return dayjs(dateString).add(days, "day").format("YYYY-MM-DD");
}

// The package I chose from npmjs.com (installed with: npm install chalk)
export const myPackage = "chalk";