// Spread Operator (...)
// The spread operator (...) is used to expand elements of an array or object.
//
// 👉 For Arrays (Copying & Merging):
 //...nums spreads the values of nums into newNums.

const name=["samsung","realme","Redmi"];
const guru1=[...name,"Apple","Motorola"];
console.log(guru1);     //for arrays



// For Objects (Copying & Merging):
//...user copies the existing properties, and we add a new one (city).

const name1={fname:"Samsung",lastname:"Korea"};
const guru2={name:"Apple",...name1};
console.log(guru2);     //for objects




