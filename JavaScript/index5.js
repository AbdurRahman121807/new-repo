function addNumber(a, b, c) {
  return a + b + c;
}
let numbers=[1,2,4]
let sum=addNumber(...numbers);
console.log(sum);
