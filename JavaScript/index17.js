class Student {
  constructor(id, name, age) {
    this.id = id;
    this.name = name;
    this.age = age;
  }

  set studentName(name) {
    this.name = name;
  }
  get studentInfo() {
    return this.name + " " + this.age;
  }
}
let s1 = new Student(1, "Abdur Rahman", 25);
// console.log(s1["name"]);
s1.studentName = "la la la";
console.log(s1.name);
console.log(s1.studentInfo);
