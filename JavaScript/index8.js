let numbers = [10, 20, 40, 50, 60];

// For loop
for (let i = 0; i < numbers.length; i++) {
  //   console.log(`Index ${i}=${numbers[i]}`);
}

// For Each loop
let squareNumbers = [];
numbers.forEach((number, index) => {
  //   console.log(`Index ${index} = ${number}`);
  squareNumbers.push(number * number);
});
// console.log(squareNumbers);

numbers.forEach(function (number, index, arr) {
  arr[index] = number + 5;
});
console.log(numbers);

