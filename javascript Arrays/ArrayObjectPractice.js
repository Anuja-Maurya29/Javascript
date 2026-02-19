const users = [
  { id: 1, name: "Anuja", age: 22, city: "Delhi", isActive: true },
  { id: 2, name: "Dev", age: 28, city: "Mumbai", isActive: false },
  { id: 3, name: "Priya", age: 19, city: "Bangalore", isActive: true },
  { id: 4, name: "Vikram", age: 35, city: "Chennai", isActive: true },
  { id: 5, name: "Sara", age: 25, city: "Pune", isActive: false },
  { id: 6, name: "Riya", age: 30, city: "Delhi", isActive: true },
  { id: 7, name: "Neha", age: 27, city: "Mumbai", isActive: true },
  { id: 8, name: "Karan", age: 40, city: "Bangalore", isActive: false },
  { id: 9, name: "Riya", age: 23, city: "Delhi", isActive: true },
  { id: 10, name: "Arjun", age: 32, city: "Kolkata", isActive: false },
  { id: 11, name: "Sara", age: 29, city: "Chennai", isActive: true },
  { id: 12, name: "Kabir", age: 21, city: "Pune", isActive: false },
  { id: 13, name: "Pooja", age: 26, city: "Bangalore", isActive: true },
  { id: 14, name: "Dev", age: 34, city: "Mumbai", isActive: true },
  { id: 15, name: "Isha", age: 20, city: "Delhi", isActive: false },
  { id: 16, name: "Aditya", age: 31, city: "Chennai", isActive: true },
  { id: 17, name: "Pooja", age: 24, city: "Kolkata", isActive: true },
  { id: 18, name: "Sameer", age: 38, city: "Bangalore", isActive: false },
  { id: 19, name: "Tanvi", age: 22, city: "Mumbai", isActive: true },
  { id: 20, name: "Rohan", age: 36, city: "Delhi", isActive: false }
];
//printing all results by loop
let result  = new Array();
for(let i=0;i<users.length;i++){
    console.log(users[i]);
      
}
//2) sum of all age 
let AgeSum =0;
users.map((emp)=>  AgeSum+=emp.age);
console.log("Sum of all age",AgeSum);

//3)Altering age 
users.reduce((acc,cv)=>cv.age+=100);
console.log(users);

// users.map()

