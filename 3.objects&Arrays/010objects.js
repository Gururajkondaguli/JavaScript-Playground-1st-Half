let guru =
    {
    name:"and I am Realme",
    age:25,
    greet:function()
    {
        console.log("hi I am samsung" +  " " + this.name);
    }

}

console.log(guru.name);
console.log(guru.age);

guru.greet();


console.log("------------------------------------------------------------");
console.log("------------------------------------------------------------");
console.log("------------------------------------------------------------");


/*let guru = {
    name: "and I am PYTHON",  // name should be a string
    age: 25,
    greet: function() {
        console.log("hi I am JAVA " + this.name);  // greet method works fine now
    }
}

console.log(guru.name);
console.log(guru.age);

guru.greet();*/
