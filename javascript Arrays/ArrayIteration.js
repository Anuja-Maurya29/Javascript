//this tuitorial is about all Array Iteration and its methods

//1) forEach( value, index,array) ->it calls a callback function on each and every element
//when you wnat to perform something ion every element
const nums =[1,2,3,4,5];
let result = " ";
nums.forEach(product)
function product(value, index,array){ value *=10;
result +=value;
}
console.log(result); 

//2) map(value,index, array) ->  transform array into new array  
// by performing  a function used when you need 
// new array . Although it does not change the new 

const num1 = [1,2,3,4,5];
const num2= num1.map(Table);
function Table(value){
return value*2;
}
console.log(num1);
console.log(num2);


//3) flatMap()  ->

let b; 
console.log(b);
b=7;