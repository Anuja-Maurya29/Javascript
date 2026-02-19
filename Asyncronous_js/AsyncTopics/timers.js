/*## 📌 Part 2: Timers & Blocking

1.  Run this code and measure the delay:

   Question: Why does the `setTimeout` callback run **later than 2s**?
*/
// console.time('timer'); //1
// setTimeout(() => {
//   console.timeEnd('timer'); //3
// }, 2000);

// for (let i = 0; i < 1e9; i++) {} // heavy loop //2
//ans because for loops block the code 

/*## 📌 Part 3: Callbacks vs Promises vs Async/Await

1.  Write the same logic in 3 different ways:
    -   Using `setTimeout(callback)`
    -   Using `Promise.then`
    -   Using `async/await`

Logic: Wait for 2 seconds, then print `"Done!" */
setTimeout(()=>{
    console.log("done");
},2000)

function myfunc() {
     return new Promise((resolve,reject)=>{
setTimeout(()=>{
    resolve("done");
},4000)
})
}
const result =myfunc();
result.then((res)=>{
    return res;
})
.then((res)=>{
    console.log(res);
})

async function first(){
  const promise = await second();
  console.log(promise);
}
function  second(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("done uimg async");
        },6000)
    })
}
first();