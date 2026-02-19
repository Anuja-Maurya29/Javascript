// console.log("understang event loop flow "); //1

// console.log('1'); //2
 
// setTimeout(() => console.log('timeout 1'), 0);  //11

// Promise.resolve().then(() => console.log('promise 1')); //8

// console.log('2');//3

// setTimeout(() => console.log('timeout 2'), 0); //12

// Promise.resolve().then(() => console.log('promise 2'));  //9

// console.log('3'); //4

// console.log("second flow"); //5

// async function test() {
//   console.log('A');     //6
//   await Promise.resolve();  
//   console.log('B');    //10
// }
// test();
// console.log('C');  //7

/*
Given this snippet, fix it so that it prints in the correct order:\
Expected: 1 → 2 → 3 → 4
 js
*/

// ### 1️⃣ Simple Promise
// 📝 **Task:**  
// Create a Promise that waits for 2 seconds and then resolves with `"Data loaded successfully"`.  
// Use `.then()` to print the result.

// 💡 **Expected Output:**
// ```

// Data loaded successfully
// */

const myPromise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
   resolve('data loaded sucessfully')
    },2000)
})

myPromise.then((result)=>{
    console.log(result);
})

// ### 2️⃣ Promise Chain
// 📝 **Task:**  
// Chain multiple `.then()` calls:
// - Start with `"Data"`
// - Add `" loaded"` in next `.then()`
// - Add `" successfully"` in the next

// 💡 **Expected Output:**
// ```


const myPromise2 = new Promise((resolve,reject)=>{
    return resolve("data")

}).then((res)=>res+"loaded").then((data)=>data+"sucessfully").then((result)=>{
    console.log(result);
})
