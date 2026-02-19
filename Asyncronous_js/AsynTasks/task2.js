/*
### 2️⃣ Callback Chain Example
📝 **Task:**  
Simulate three async operations using `setTimeout()`:
- `readData()` → prints `"Reading data..."`
- `processData()` → prints `"Processing data..."`
- `saveData()` → prints `"Saving data..."`

Use **nested callbacks** to ensure they run one after another (in order).

💡 **Expected Output:**
```

Reading data...
Processing data...
Saving data... */

function reading(){
setTimeout(() => {
    console.log("reading data");
    setTimeout(() => {
        console.log("processing data");
        setTimeout(() => {
            console.log("saving data");
        }, 1000);
    }, 1000);
}, 1000);
}



reading()