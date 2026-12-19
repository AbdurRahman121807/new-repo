// Callback and Higher order function

// const square = (x) => {
//   console.log(`Square of ${x} is : ${x * x}`);
// };

function square(x) {
  console.log(`Square of ${x} is : ${x * x}`);
}

// const y = square;
// y(5);

function higherOrderFunction(num, Callback) {
  Callback(num);
}
// higherOrderFunction(6, square);

// Practice Higher Order function and Call Back Function
function sum(num1, num2) {
  let sum = num1 + num2;
  console.log(`Sum of ${num1} and ${num2} is : ${sum}`);
}

function higherOrderSum(num1, num2, callback) {
  callback(num1, num2);
}
higherOrderSum(10, 20, sum);
