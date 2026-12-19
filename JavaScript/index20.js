// CallBack function

function taskOne(callback) {
  console.log("Task1");
  callback();
}
function taskTwo(callback) {
  setTimeout(() => {
    console.log("Task2");
    callback();
  }, 3000);
}
function taskThree() {
  console.log("Task3");
}

taskOne(() => {
  taskTwo(() => {
    taskThree();
  });
});
