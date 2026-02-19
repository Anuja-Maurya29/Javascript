/*## 🔁 SECTION 3 — ASYNC / AWAIT

### 1️⃣ Simple Async Function
📝 **Task:**  
Write an async function that waits for 2 seconds and returns `"Completed"`.  
Call it and print the output.

💡 **Expected Output:**
```

Completed */
async function async1(){
    return new Promise((resolve,reject)=>{
         setTimeout(()=>{
        resolve("Completed using asyn function ");
    },2000)
    })

}
async1().then((res)=>{console.log(res);})