/*## 🧱 SECTION 1 — CALLBACKS

### 1️⃣ Basic Callback Example
📝 **Task:**  
Create a function `doTask(callback)` that prints `"Task started"`, waits for 2 seconds, and then calls `callback()` which prints `"Task finished"`.

💡 **Expected Output:**
```

Task started
Task finished*/

function doTask(taskStatus){
    console.log("task started");
    setTimeout(()=>{
taskStatus()
    },2000)
}
doTask(()=>{console.log("task finished");})
