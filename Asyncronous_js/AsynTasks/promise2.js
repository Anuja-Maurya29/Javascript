/*
### 2️⃣ Promise Chain
📝 **Task:**  
Chain multiple `.then()` calls:
- Start with `"Data"`
- Add `" loaded"` in next `.then()`
- Add `" successfully"` in the next

💡 **Expected Output:**
```

Data loaded successfully */
const mypromise =new Promise((resolve,reject)=>{
    setTimeout(()=>{
        return resolve("data");
    },2000)
})
mypromise.then((res)=>{
    return res+" Loaded";
})
.then((res)=>{
    return res+ " Sucessfully";
})
.then((res)=>{
    console.log(res);
})