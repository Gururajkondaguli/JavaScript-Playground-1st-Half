// try
// {
//     let a=10/0;
//    console.log(a);
// }
// catch(error)
// {
//     console.log("oops some thing hapenned" + error);
// }


try
{
    const prompt=require("prompt-sync")();
    let result=prompt("enter a value");
    let result1 = result / 0;
    console.log(result1);

}

catch (result1)
{
    console.log("Oops! Something went wrong: " + result1);
}
