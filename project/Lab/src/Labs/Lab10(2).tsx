interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}
let calc: Calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};
console.log("Addition:", calc.add(5, 3));
console.log("Multiplication:", calc.multiply(5, 3));