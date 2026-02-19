// this is all about arrays sorting methods
//1)sort() -> sort array alphabatically  alter orignal array
const fruits =["banana", "kiwi", "stwaberry","orange"];
console.log(fruits);
console.log(fruits.sort());


//2) toSorted()  -> return new sorted array
console.log(fruits.toSorted());

//3)reverse() -> reverse an  array an d alter the orignal array
console.log(fruits.reverse())

//4) toReversed() ->  reverse in safe way provide an new array
console.log(fruits.toReversed());

//5) to sort number  use sort((a,b)->a-b) funtion with compare function
const numbers =[88,70,4,36,24];
console.log(numbers);
console.log(numbers.toSorted((a,b)=> a-b));//ascending  order
console.log(numbers.toSorted((a,b)=> b-a));//decendending order

//6) min no in array