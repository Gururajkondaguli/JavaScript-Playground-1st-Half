let gk=setInterval( () =>{
    console.log("I will Print after 5 seconds continuously")
},5000);

setTimeout( ()=>{
    clearInterval(gk)
    console.log("I am stopped printing")

},5000);