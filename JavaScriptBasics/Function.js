//This tutorial is all about functions
/* Function -> It is a block of code taht perform
                sepecific task
*/
//1) Function Decleration ->before using it
/* Function defination=decleration
function func_name(parameter){}
*/
console.log("Function Decleration {}");
let num1=2,num2=3;
console.log("Addition function");
function add(a,b){
    return a+b;//value returned by function
}
console.log(add(num1,num2));
// Changes in array and object by a function is visible outside
//function decleration can be nested and hoisted
console.log("example of nested function");
function AddSquare(a,b)
{
    function Square(x)
    {
        return x*x;
    }
    return Square(a) + Square(b);''
}
console.log(AddSquare(2,2));

//2) Function Expression
/* Function can also be created by Function expression , it can be anonuyms   
  used when we need to pass function as an argument 
*/
console.log("ex of function expression");
const cube = function(num){return num*num*num};
console.log(cube(3));
 //calling a function ->func_name(arguments)


 //3) Function hoisting -> js interpreter hoist the entire 
 //                    function decleration to the top of current scope 
 console.log("ex of function hoisting first call then declared");
 console.log(subtract(10,5));
 function subtract(num1,num2){return num1-num2;}

 //4) Recursion -> fuction calling itself
 /*   Recursion and loop woks same both run code multiple times
       both needs an codition to stop. recusion uses function stack*/
       console.log("ex of Recursive function");
       console.log("With LOOPS");
       for(let i=1;i<=5;i++){
        console.log(i);
       } 
       console.log("With recursion");

       function loop(i){
       if(i>5)
        {
            return;
        }
        console.log(i);
        loop(++i);
       }
       loop(1);

       //5)IIFE -> Immedieatly invoked function expression 
       /* It direcly calls a function  it is defined as expression */

      const greet= (function greet(){return "hello";})();
      console.log(greet);

      //6)Function Scopes and Closures
      /*   Function forms a scope for the variables means they 
            can't be accessed outside the function  works sort of encapsulation */

        let name ="Anuja";
        function hello(){
            return `hello ${name}`;
        }

    