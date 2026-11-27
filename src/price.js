// Price helpers for the sandbox.
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Takes a percentage off a total. percent is 0 to 100.
export function discount(amount, percent) {
  return amount - amount * percent / 100;
}
