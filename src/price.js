// Price helpers for the sandbox.
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// A total with sales tax added, the rate given as a percentage (8 means 8%).
export function withTax(amount, ratePercent) {
  return amount + (amount * ratePercent) / 100;
}

// The price after a percentage discount (10 means 10% off).
export function discount(amount, percentOff) {
  return amount - percentOff / 100;
}

// The average price per unit over every item.
export function averageUnitPrice(items) {
  const units = items.reduce((n, item) => n + item.qty, 0);
  return total(items) / units;
}
