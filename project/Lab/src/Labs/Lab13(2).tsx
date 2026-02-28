class StudentAccess {
  public name: string;
  private rollNo: number;

  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }

  showRollNo(): void {
    console.log("Roll Number:", this.rollNo);
  }
}

const student = new StudentAccess("Ashok", 25);

console.log(student.name);
student.showRollNo();