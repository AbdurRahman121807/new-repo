// Array Destructuring
let numbers = [10, 20, 40, 50, 60];
// let [num1, num2, num3, num4, num5] = numbers;
let [num1, num2, ...z] = numbers;
// console.log(num1,",",num2,",",num3);
for (let x of z) {
  //   console.log(x);
}

// swap variable
let a = 10,
  b = 20;
[a, b] = [b, a];
// console.log(a, b);

// Object destructuring
const studentInfo = {
  name: "Abdur",
  age: 25,
  cgpa: 3.25,
  isMarried: false,
  language: {
    native: "Bangla",
    beginner: "English",
  },
};
// console.log(studentInfo);
// const { name, age, language} = studentInfo;
// console.log(name);
// console.log(age);
// console.log(language);

// Destructuring function parameter
const studentInfo2 = ({ id, name }) => {
  console.log(`Name:${name}\nId:${id}`);
};
const student = {
  name: "Abdur Rahman",
  id: 95,
};
studentInfo2(student);
