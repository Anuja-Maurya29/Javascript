//Objects in js tutorial
/*primitive ->stores single values
object ->stores multiple values, complex data
*/
//1)Object decleration :literal ,object constructor
const emp ={
    name:"Anuja", //object literal
    age:21
};
emp.name="pragya";
emp.age=22;
console.log(emp);
// const emp =new Object(); ->constuctor
console.log(emp.name);
//console.log(emp["name"]);
let emp2=emp;
console.log(emp2);

//nested obj 
let student={
    fname:"Anuja",
    lname:"Maurya",
    age:21,
    location:{
        city:"Indore",
        pin:452010
    },
     fullName:function(){
        console.log(this.fname +" "+ this.lname);
     }

};
console.log(student.location.city);
student.fullName();

