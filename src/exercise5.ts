// Task 1 & 2 - generic function that works for any array type
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

// Examples
console.log(getFirstElement([1, 2, 3]));        // number
console.log(getFirstElement(["a", "b", "c"]));  // string
console.log(getFirstElement([true, false]));     // boolean