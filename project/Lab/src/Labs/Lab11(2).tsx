type PointType = {
  x: number;
  y: number;
};

interface PointInterface {
  x: number;
  y: number;
}

function printPoint(point: PointType | PointInterface): void {
  console.log("X:", point.x);
  console.log("Y:", point.y);
}

let point1: PointType = { x: 10, y: 20 };
let point2: PointInterface = { x: 30, y: 40 };

printPoint(point1);
printPoint(point2);
