let fullName = "";
let age = 18;
if (age >= 18) {
  fullName = "Abdur Rahman";
}
// console.log(fullName);

const friends = ["Shozib", "Riyad", "Tareq", "Shahin", "Asad"];
console.log(friends);
console.log(typeof friends);

// ForEach
friends.forEach((friend, index) => {
  //   console.log(friend, index);
});

// For Of
for (let friend of friends) {
  //   console.log(friend);
}

for (let i = 0; i < friends.length; i++) {
  //   console.log(friends[i]);
}
