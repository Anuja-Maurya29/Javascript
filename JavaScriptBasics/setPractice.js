/*Create a Set
Create a Set containing numbers 1, 2, 3, 4, 4, 5.
Print the Set and its size.*/
let set1 = new  Set([1,2,3,4,4,5]);
console.log(set1,"size:",set1.size);

/*Check existence
Check if 3 and 6 exist in the Set you created above.*/
console.log("set1 conatins 3:",set1.has(3),"set1 contains 6:",set1.has(6));

/*Add/Delete
Add 6 to the Set.
Delete 2 from the Set.
Print the updated Set.*/
console.log("current set",set1);
set1.add(6);
set1.delete(2);
console.log("Updated set",set1);
/*Loop through Set
Create a Set of fruits: "apple", "banana", "mango".
Print each fruit using:
for...of
.forEach()*/
let fruits= new Set(["apple", "banana", "mango"]);
console.log("using for each()");
fruits.forEach((fruit)=>console.log(fruit));
console.log("using for of loop");
for(let fruit of fruits)
{
    console.log(fruit);
}
/*
Use spread operator
Convert the Set into an array using the spread operator and print it.*/
let arr = [...fruits];
console.log(typeof(arr));
/*Remove duplicates

Given array: [1,2,2,3,3,3,4,5,5]
Use Set to remove duplicates and print the unique array.*/
let array=[1,2,2,3,3,3,4,5,5];
let updatedArray =[...new Set(array)];
console.log(updatedArray);

/*Count unique words
Sentence: "this is a test this is fun"
Count the number of unique words using Set.*/
let Sentence="this is a test this is fun";
let words =new Set(Sentence.split(" "));
console.log(words,"UNoique words are",words.size);

/* Union of Sets
setA = [1,2,3], setB = [2,3,4]
Find union of setA and setB using Set.*/

let setA= new Set([1,2,3]);
let setB= new Set([2,3,4]);
console.log(...setA.union(setB));
/*Intersection of Sets
Same sets as above, find intersection (common elements).*/
console.log(setA.intersection(setB));
/*Difference of Sets

Same sets as above, find elements in setA not in setB.*/
console.log(setA.difference(setB));
/*Filter duplicates from user input

Given array of emails:
["a@gmail.com", "b@gmail.com", "a@gmail.com", "c@gmail.com"]
Print only unique emails.*/
let emails=["a@gmail.com", "b@gmail.com", "a@gmail.com", "c@gmail.com"];
let uniqueEmails=[...new Set(emails)]
console.log("All emails",emails);
console.log("ONly unique emails,",uniqueEmails);

/*Unique IDs

You have an array of objects:*/

let users = [
  { id: 1, name: "Anuja" },
  { id: 2, name: "Ravi" },
  { id: 1, name: "Anuja" }
];
let uniqueId= [... new Set(users.id)];
console.log(uniqueId);