// lets learn searching in Array
// 1) indexOf(element) ->  search an array with an element value and return the index
const fruits =["apple","banana" ,"grapes"];
let index = fruits.indexOf("apple");
console.log(index);
console.log(fruits.indexOf("grapes"));

//2) lastIndexOf(element) -> returns last occurance of element 
fruits.push("mango","apple","banana");
console.log(fruits);
// [ 'apple', 'banana', 'grapes', 'mango', 'apple', 'banana' ]
console.log("Lst index of banana : "+fruits.lastIndexOf("banana"));

//3)includes(Search-element) check if element present in array or not return true or false
let numbers = [10,20,30,40,50];
console.log(numbers.includes(20));
console.log(numbers.includes(70));

//4) find(callback(value, index, array)) -> serch an array for the first element that matches the conditon otherwise returns false
console.log("Finds the first no greater than 18 using find()");
const vote =[18,3,34,23];
console.log(vote);
//console.log(vote.find(age =>age>18));
//or we can write a functiuon too 
console.log(vote.find(ageFunction));
function ageFunction(value ,index ,array){
    return value>18;
}

//5) findIndex() -> same as find() but it returns the index
console.log(vote.findIndex(ageFunction));

//6) findLast()  -> it starts frim the end of the array
console.log(vote.findLast(ageFunction));
//7) findLastINdex()   --> retiurn the index of findLast element 
console.log(vote.findLastIndex(ageFunction));
