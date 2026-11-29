// Price helpers for the sandbox.
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// A total with sales tax added, the rate given as a percentage (8 means 8%).
export function withTax(amount, ratePercent) {
  return amount + (amount * ratePercent) / 100;
}

// Rounds an amount to two decimal places.
export function roundMoney(amount) {
  return Number(Math.round(Number(amount + 'e2')) + 'e-2');
}
