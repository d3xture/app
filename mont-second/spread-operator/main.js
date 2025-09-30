let age = Math.floor(Math.random() * 20)

let canVote = age >= 18 ? "Yes 🚗" : "No 🚫";

console.log(canVote)


// spread

let fruits = ["🍎", "🍌"];
let moreFruits = ["🍍", "🍇"];

console.log(...fruits, ...moreFruits)

let colors = ["red", "green", "blue"];

let colorsCopy = [...colors]
console.log(colorsCopy)

let person = { name: "Ali", age: 20 };

let bioData = {...person,
    country: "Pakistan"};
console.log(bioData)
