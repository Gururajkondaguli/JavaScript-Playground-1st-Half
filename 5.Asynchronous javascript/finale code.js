let gk=setInterval( () =>{
    console.log("I will Print upto 5 seconds continuously")
},1000);

setTimeout( ()=>{
    clearInterval(gk)
    console.log("I am stopped printing")

},3000);