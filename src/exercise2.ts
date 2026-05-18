// Task 1 - explicit types
function calculateDiscount(price: number, discount: number): number {
  return price - price * discount;
}

// Task 2 & 3 - optional parameter with default value
function calculateDiscount2(price: number, discount?: number): number {
  discount = discount ?? 0.10;
  return price - price * discount;
}