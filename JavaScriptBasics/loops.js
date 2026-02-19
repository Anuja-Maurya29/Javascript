//this contain loops tutorial
//repeat actions until specific condition evaluates false

//1)for loop(initialization;condition;inn/decc){code}
console.log("for loop");
for(let i=1;i<=5;i++){
console.log(i);
}

//2)while(condition){code}
let i=1;
console.log("while loop");
while(i<5){console.log(i++);}
//3)do while();->run atleast once
console.log("do- while loop");//i=5
do{
console.log(i++);
}while(i<10);
//break statement ->terminate the loop or switch
console.log("using break stop when i=6");
for(let i=1;i<10;i++)
{

    console.log(i);
    if(i==6)break;
}
//continue ->terminates current execution and restart the loop 
console.log("odd no using continue");
for(let i=1;i<10;i++){
    if(i%2==0)continue;
    console.log(i);
}
//for in loop ->iterationg through object data or nested objects
//countimg obj properties , dynamically access values
//for ( let key in object ) loop ->iterates over object
const emp={
    name:"Anuja",
    age:21,
    location:{
    city:"indore",
    area:"Vijay Nagar",
    pin:452010

    }
    
};
for(let keys in emp.location){
    console.log(keys,":",emp.location[keys]);
}
console.log("using for of in objects ");
for(let value of Object.values(emp.location)){
    console.log(value);
}
//for(values of iterables)
//for in -> iterates over user defined properties names(keys in objects)
//for of => used to iterate over iterable objects propeerty values(value of iterables)
console.log("for of loop");
let arr =[1,2,3,4,5];
arr.name="Anuja";
for(let num of arr){
    console.log(num);
}
for(let index in arr){
    console.log(index);
}

//working with array of objects
console.log("working with array of objects");
    let students=[
        {name:"Anuja",age:21},
        {name:"pragya",age:22}
    ];
    for(let val of students){
        console.log(typeof(Object.values(val)));
        // console.log(typeof(val),val);
    }