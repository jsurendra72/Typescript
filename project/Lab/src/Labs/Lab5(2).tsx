type Operation = (a: number, b: number) => number;
const add: Operation = (a, b) => {
  return a + b;
};
const multiply: Operation = (a, b) => {
  return a * b;
};
console.log(add(5, 3));
console.log(multiply(4, 2));