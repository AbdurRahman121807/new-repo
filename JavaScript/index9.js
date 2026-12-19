let numbers = [10, 20, 43, 50, 61];
const squareNumber = numbers.map(function (number) {
  return number * 2;
});
// console.log(squareNumber);
const result = numbers.map(function (number, index) {
  return `Index ${index}=${number}`;
});
// console.log(result);

const newArray = numbers.filter(function (number) {
  return number % 2 === 0;
});
console.log(newArray);

