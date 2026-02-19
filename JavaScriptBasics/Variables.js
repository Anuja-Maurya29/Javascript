// Variables in javaScript
// variable  -> It's just like an conatiner that can hold 
// any type of values number, string , object ,function etc 
//1)Variable Decleration 

let b; // this do not have  any value currently just a variable to hold it 

//2) Initializing the Variable 
// by using Assignment operator "="
b=7; 
let a =10;
let name = "Anuja";
console.log("hello");
age =10; // no proper decleration makes it global
console.log(age);
console.log(b);

//3) Diffrent ways to declare variable 
//var , let , const
//var -> older version ,error prone, global scope
let var1 =10;  let var2 =20; const var3 =30;

//4) let  -> limits the variable scope to block level
//The let declaration declares re-assignable, 
//block-scoped  and functional local variables, optionally initializing each to a value.
// let cannnot be redeclared in same scope
{

    let num =100;
    console.log(num);
}
//console.log(num); -> refrence error 

//5) const variables -> need to initilize and can't reassign value 
const num = 20;
console.log(num);
//num =40; ->TypeError: Assignment to constant variable.
//You can update, add, or remove properties of an object declared using const

const employee ={ name:"Anuja", age:21};
console.log(employee);
employee.name="Maurya";//content changes but it stills points to the same location 
console.log(employee);


//FOLLOW UP QUESTIONS :
/*
1.What is variable and its importance?
2. How to declare and initialize varibales?
3.what is var and let?And diffrence btw them.
4.When to use let and const. ->Use const when you can, and use let when you have to.

*/