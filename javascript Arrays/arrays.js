// Arrays in js 
//collection of orderd data items

//decleration
let arr1 = new Array(5);
let arr2 = [10,20,30,40,50];
for(let i = 0 ; i<arr1.length;i++)
{
  arr1[i]=i;  
}

//adding elements at last : push()
arr1.push(5);

//adding at front : unshift()
arr1.unshift(1);

//remove last element  :  pop()
arr1.pop();

//remove first element :  shift()
arr1.shift();

//push(),unshift() || pop(), shift() add\delete elements
console.log(arr1);
console.log(arr2);
// concat two arrays 
console.log(arr1.concat(arr2));

// Convert array to String  : toString()
let arr3 = arr1.toString();
console.log(arr3);
const num = 20;
console.log(typeof(num));
console.log(typeof(num.toString()));

// date to string example 

const date = new Date()
console.log(date.toString()); //  more readable format 
console.log(date);
