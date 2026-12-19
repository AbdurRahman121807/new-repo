function studentInfo1(name, age) {
  return {
    name,
    age,
  };
}
// console.log(studentInfo1("Abdur Rahman", 25));

let message = {
  // body:function(){
  //     return "HI,I am object function";
  // }
  body() {
    return "HI,I am object Function";
  },
};
console.log(message.body());
