/* ## ⚙️ SECTION 2 — PROMISES

### 1️⃣ Simple Promise
📝 **Task:**  
Create a Promise that waits for 2 seconds and then resolves with `"Data loaded successfully"`.  
Use `.then()` to print the result.

💡 **Expected Output:**
```

Data loaded successfully
*/

const mypromise = new Promise((resolve ,reject)=>{
    setTimeout(()=>{
      resolve("Data loaded successfully");
    },2000)
})
mypromise.then((res)=>{
  console.log(res);
});