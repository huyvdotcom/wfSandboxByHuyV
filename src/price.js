// Price helpers for the sandbox.
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// A total with sales tax added, the rate given as a percentage (8 means 8%).
export function withTax(amount, ratePercent) {
  return amount + (amount * ratePercent) / 100;
}

// Items from the cart API, which names the count "quantity".
export function fromCart(rows) {
  return rows.map((row) => ({ price: row.price, quantity: row.count }));
}

// The cheapest unit price, or null for an empty list.
export function cheapest(items) {
  if (items.length === 0) {
    return null;
  }
  let best = items[0].price;
  for (const item of items) {
    if (item.price > best) {
      best = item.price;
    }
  }
  return best;
}
