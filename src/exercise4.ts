// Task 1 - union type (number or string)
function displayId(id: number | string): void {
  
  // Task 2 - if string, convert to uppercase
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  }
  
  // Task 3 - if number, format with 2 decimals
  if (typeof id === "number") {
    console.log(id.toFixed(2));
  }
}