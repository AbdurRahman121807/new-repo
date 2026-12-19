let numbers = [10, 50, 4, 30, 60];
console.log(numbers);
const result = numbers.find((number, index) => {
  return number % 2 === 0;
});
console.log(result);
