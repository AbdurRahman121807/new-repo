// Synchronous programming
const taskOne = () => {
  console.log("task 1");
};

const taskTwo = () => {
  console.log("task 2");
};

const dataLoading = () => {
  console.log("task 3", "Data Loading");
};

const taskThree = () => {
  setTimeout(dataLoading, 3000);
};

const taskFour = () => {
  console.log("task 4");
};

const taskFive = () => {
  console.log("task 5");
};

taskOne();
taskTwo();
taskThree();
taskFour();
taskFive();
