const prompt = require("prompt-sync")();

// Get input and convert to numbers
let a = Number(prompt("Enter a number a: "));
let b = Number(prompt("Enter a number b: "));

const add = (a, b) => {
    return a + b;
}

console.log(add(a, b));


console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");



// function fullName(firstName, lastName) {
//     return firstName + " " + lastName;
// }
//
// const name=fullName("John", "Doe");
// console.log(name);