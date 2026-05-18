// Task 1 & 2 & 3 - Interface with optional email
interface Student {
  name: string;
  gpa: number;
  email?: string;
}

// Task 2 - typed parameter
function printStudent(student: Student): void {
  console.log(student.name);
  console.log(student.gpa);
}

// Task 4 - invalid object (will show error)
// printStudent({ name: "Alex", gpa: "high" }); // red underline on gpa