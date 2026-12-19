// For of , For in loop

// For loop
const names = ["Abdur", "Shozib", "Asad", "Shahin"];
for (let i = 0; i < names.length; i++) {
  //   console.log(names[i]);
}

// For of
for (let name of names) {
  //   console.log(name);
}

//For in
const friend = {
  name: "Shozib",
  age: 25,
  subject: "Math",
  isMarried: true,
};

for (let key in friend) {
  console.log(key, ":", friend[key]);
}
