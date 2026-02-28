interface Student {
  name: string;
  marks: number;
}
interface StudentList {
  [index: number]: Student;
}
let students: StudentList = [
  { name: "surendra", marks: 85 },
  { name: "Ravi", marks: 90 },
  { name: "reddy", marks: 78 }
];
students.forEach((student) => {
  console.log("Name:", student.name);
  console.log("Marks:", student.marks);
});