// all kid of loops 
// for , while , dowhile, for forEach, for in 
 
//1) for whike , do- while
for(let i =1;i<=10;i++){
    console.log(i);
}

// for-of -> iterates on object array  strings
let name ="anuja"
let arr=["hello" , "everyone" ,"bless u"]
for( char of name){
    console.log(char);
}
for( item of arr){
    console.log(item);
}

// for in loop => iterates over object keys
let student ={
    name:"anuja",
    location:{
        city:"indore",
        country:"india"
    },
    age:21
}
for( keys in student){
    console.log(keys);
}

// forEach
let num=[10,20,30,40]
num.forEach(()=>(Element, index, array))
{
    console.log("num is ", Element ,"at index", index);
    console.log("array is ",array);
}