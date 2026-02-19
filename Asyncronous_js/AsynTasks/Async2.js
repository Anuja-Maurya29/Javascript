/*### 2️⃣ Async Sequence
📝 **Task:**  
Create async functions:
- `fetchData()` → logs `"Fetching data..."`
- `processData()` → logs `"Processing data..."`
- `saveData()` → logs `"Saving data..."`

Call them **in order** using `await`.

💡 **Expected Output:**
```

Fetching data...
Processing data...
Saving data...
  */
 
 async function fetch(){
    return new  Promise((resolve,reject)=>{
        setTimeout(()=>{
          resolve("fetching data")
        },1000)
    })
 }
 async function process(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("processsing data")
        },2000)
    })
 }
  async function saving(){
    return  new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("saving data")
        },3000)
    })
  }
 async  function result(){
    let res1 = await fetch();
    let res2 = await process();
    let res3 = await saving();
    console.log(res1);
    console.log(res2);
    console.log(res3);
   }
   result();




   