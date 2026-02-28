type Point = {
  x: number;
  y: number;
};
function printPoint(point: Point): void {
  console.log("x:", point.x);
  console.log("y:", point.y);
}
const point1: Point = {
  x: 5,
  y: 10
};
printPoint(point1);