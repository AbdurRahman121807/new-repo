const students = [
  { name: "Rahim", cgpa: 3.5, age: 22 },
  { name: "Karim", cgpa: 2.8, age: 24 },
  { name: "Sakib", cgpa: 3.75, age: 21 },
  { name: "Hasan", cgpa: 3.0, age: 23 },
];
// console.log(students);
function studentsInfo(students) {
  //   console.log(students);
  return students
    .filter((x) => {
      return x.cgpa >= 3;
    })
    .map((y) => {
      return y.name;
    });
}
// console.log(studentsInfo(students));

const name = students
  .filter((x) => {
    return x.cgpa > 3;
  })
  .filter((y) => {
    return y.age > 21;
  })
  .map((z) => {
    return z.name;
  });
console.log(name);
