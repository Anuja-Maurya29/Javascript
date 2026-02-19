// //this is higher order function  ->
// /* function can be treated as varaiblke , passed as atrgumnet or can be returned  */
// //1. assigning function yo variable
// let say =()=>{
// return "helo";
// };
// console.log(say());
// //passing as argument 
// let name ="Anuja";
// function msg (say,name)
// {

// return say+ name;
// }
// console.log(msg(say(),name));
// //return an function 

// function hello(){
//     return ()=> {
//         console.log("jal lijiye");
//     };
// }
//  hello()();
// a()
console.log(typeof(typeof(1)));
//var function scope
let a= 10;
{
   let a=20;
}
console.log(a);
// lecxical scope 
console.log("lexical scope");
function outer(){
  let outerVar = "outer";

  function inner(){
    console.log(outerVar);
  }
  return inner;
}

const fn = outer();
fn(); // ✅ "outer"