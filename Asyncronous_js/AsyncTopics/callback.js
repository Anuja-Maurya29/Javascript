function powerTwo(n){  //callback function
    return n*n;
}
function powerThree(powerTWo,n){ //hof function
    return powerTWo(n)*n;
}
let cube =powerThree(powerTwo,3);
console.log("square",powerTwo(3));
console.log("cube",cube);

console.log("example2");

function func1(callback){

console.log("thsi takes a callback function");
//we can provide condition and then check weather to call callback or not, error handling
callback();
}
func1(()=>{console.log(" this is a callback function");})

/*Write a function greet(name, callback) that:

Prints "Hello, <name>"

Then calls a callback function that prints "Welcome!" */
function greet(name ,callback){
    console.log(`hello,${name}`);
    callback();
}
greet("Anuja",()=>{
    console.log("welcome!"); //callback
})
/*2️⃣ Callback with Timeout

Write a function download(callback) that:

Waits for 2 seconds

Then prints "Download complete"

Finally calls the callback which prints "Processing data..."*/
function download(callback){
    setTimeout(()=>{
        console.log("Download Complete");
    },2000)
    callback();
}
download(()=>{
    console.log("processing data");
})

/*Fetching data...
Processing data...
Saving data...
All tasks completed!
Each step should take 1 second. */
function fetch(){
    setTimeout(()=>{ 
        console.log("Fetching Data");
        setTimeout(()=>{
            console.log("processing");
            setTimeout(()=>{
                console.log("saving data");
                setTimeout(()=>{
                    console.log("All task Complete");
                },1000)
            },1000)
        },1000)
    },1000)
}
fetch();

/* Create a function getUser(callback) that waits 2 seconds and then passes a user object like:
{ name: "Anuja", age: 22 }
to the callback function.
Call it and log the user’s name.*/
function getUser(callback){
      user={name:"Anuja",age:22}  
    setTimeout(() => {
    callback(user)
    }, 2000);
}
getUser((user)=>{
    console.log(user.name);
})