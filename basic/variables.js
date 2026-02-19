/*
🥉 Beginner
Write a script to print your name and age in the console.

Create a variable radius = 5 and calculate the area of a circle.

Check if a number is even or odd.

Print all numbers from 1–10 using a loop.

Write a function that takes two numbers and returns the larger one.*/


// 1. Print name and age
let name = "Anuja Maurya";
let age = 21;
console.log(`my name is ${name} and my age is ${age}`);

// circle radius 
const radius = 5;
console.log(` radius is ${Math.round(Math.PI*radius)}`);

const max = (a,b)=>{

return Math.max(a,b)
}

console.log("max no is", max(9,4));

// even odd 
const check =(num)=>{
if(num%2==0){
    return console.log("even no");
}
else{
    return console.log("odd no");
}
}
check(4);
check(9)
// variables - > var  let const 
// var -> functional scope  , hoisted  initialize= undefined
// let, const -> block scope , hoisted TDZ  not initializes

// reassigned
 var a1 = 10;
let a2 = 10;
const a3 = 10;
console.log(a1,a2,a3);
a1= 20 , a2= 30 
// a3= 40 -> TypeError: Assignment to constant variable.
console.log(a1,a2,a3);

// scopes
 //1) global -> accessibkle outise any fun or block 
const msg = "Anuja";
if(true){
    console.log(msg);
}
function hello(){
let x = 10;
    return console.log(`hello ${msg}`);
}
hello();
// 2)functional scope  -> accesible only inside function 
// console.log(x); ->ReferenceError: x is not defined

//3) block scope -> accesible only inside {}
for(let i = 1; i<=10; i++){
console.log(i);
}
// console.log(i); ->ReferenceError: i is not defined

// hoisting -> moving declattion at top 
number = 20;
var number, number2
console.log(number,number2,"number and number2");

//datatype 
//primitive 
let string = "Anuja maurya"
let num1 = 20.5
let boolean = false;
let empty;
console.log(string, num1, boolean, empty);

//non primitive  -> array , object , function 
let arr = [10,20,30]
let obj ={
    name:"anuja",
    age:21
}
console.log(arr,"array");
console.log(obj.name , obj.age, "object");
// call by value cal bhy refrence 
let a = 10;
let b = a;
console.log(`a=${a},b=${b}`);
b= 30;
console.log(`a=${a},b=${b}`);//  call by value ->copy is passed
let obj2 = obj; // refrenced is passed
obj2.name="tanvi"
console.log(obj, obj2); // orignal value is modified
