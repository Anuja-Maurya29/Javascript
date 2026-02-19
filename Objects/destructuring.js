//Destructuring tutorials 
/* help  us to unpack array items and object properties
into distinct variables */
//1)ARRAY DESTRUCTURING 
let arr=[10,20,30];
let [ a1,b1,c1]=arr;
console.log(a1,b1,c1);

//nested array destructuring 
console.log("nested array destructuring");
let arr2=[10,20,[40,50,[60,70,],90]];
let [a,b,[c,d,[e,f],g]]=arr2;
console.log(a,b,c,d,e,f,g);
//...rest operator->pavcl leftovers used in 
//used in array/object destructuring , function parameters
let [num1,num2,  ...rest] =[10,20,30,40,50];
console.log(num1,num2);
 console.log("object Destructuring");
let emp={
    name:"Anuja",
    lname:"maurya",
    age :21
};
let { name:fullname,lname:lastname,age:Age}=emp;
console.log(fullname,lastname,Age);

//nested object destructuring
let emp2={
    name:"ANUJA",
    age:21,
    location:{
        city:"indore",
        pin:452010,
        area:"vijay nagar"
        
    },
    company:"bestpeers"
}

let{name,age,location:{city,pin,area},company}=emp2;
console.log(name,age,company);