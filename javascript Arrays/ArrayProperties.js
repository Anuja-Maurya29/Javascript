// Arrays properties in js

//1) length -> return the no of elements
let arr1 = [1,2,3,4,5];
let arr2 = [10,20,30,40,50];
console .log("Array 1: " + arr1);
console.log("Arrsy 2: " + arr2);
console.log("Length of  Array 1 : "+arr1.length);


//  2)push() -> add at end
arr1.push(6);

// 3)pop() -> remove element from last
arr1.pop();

//  4)shift() -> remove at  start
arr1.shift();

// 5)unshift() -> add at  start 
arr1.unshift(7);
 console.log(arr1);

// 6)concat() ->  merge to arrays
console.log("merging two arrays");
console.log(arr1.concat(arr2));
console.log("Merging arrays with spread operator(...)");

// 7)spread operator(...) -> merge arrays and values
console.log([...arr1,...arr2,89]);
  
//8) tostring() -> convert arrays elements  to string  seperated by ,
console.log(arr1.toString());

// accesing array element  using []
console.log(arr1[2]);

// 9) at()  -> returns indexed element accept both +ve and -ve(from end) values 
console.log(arr1.at(2));
console.log(arr1.at(-4));

//10) join(seperator) -> join array element like toString  but we can specify seperator
console.log(arr1.join("*"));
console.log(arr1.join("*/&"));

//11) reverse()  -> reverse the array elements  on orignal array
console.log(arr2.reverse());

//12) copyWithin(index, start ,end)  -> copy arry elements to specific index on orignal array

console.log(arr2.copyWithin(2,0,3));

//13) flat() -> multi dimension array to one d array  do not change orignal array

let arr4 = [[1,2],[3,4],[5,6]];
console.log(arr4);
console.log(arr4[2][0]);
console.log(arr4.flat());

// 14) flatMap() ->  map all elements and create new  array take  each elements one by one and then 
// give it to the callback function 
const emp = [
    {name:"Anuja", email : "Anuja@gmail.com"},
    {name:"pragya", email: "pragya@.com"}
]
console.log(emp);
let allEmails = emp.flatMap( em =>(em.email));
console.log(allEmails);

// 15) splice(starting_position ,delete_Elements, Add_Elements)  -> add\remove elements at any position
// modifies the  orignal array 
const fruits =["apple","banana", "orange"];
console.log(fruits);
fruits.splice(1,0,"mango","grapes");
console.log(fruits);
fruits.splice(1,3);
console.log(fruits);

//16) toSpliced() -> same as splice() but return new array
let update = fruits.toSpliced(0,0,"stwaberry","blueberry");
console.log(fruits);
console.log(update);

//17) slice(start_index , end_index) -> slice out a peice of array 
console.log(arr1);
console.log(arr1.slice(1,4));

//18) filter(callback) ->return a new array which pass the test function
const number=[1,8,5,6,3,25,7,22,13,20];
const odd = number.filter((num)=> num%2!=0);
console.log("odd no:",odd);
const even =number.filter((num)=>num%2==0);
console.log("even no:",even);
console.log(number);
