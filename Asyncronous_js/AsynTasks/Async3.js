/*### 3️⃣ Try-Catch Handling
📝 **Task:**  
Inside an async function, simulate a rejected promise and handle it with `try...catch`.

💡 **Expected Output:**
```

Error: Something went wrong!

```*/

async function rejected(){
    return new Promise((resolve, reject)=>{
        
         reject(new Error("rejected something went wrong"))
        
    })
}
async function result(){

    try{
        const result = await  rejected();
}
catch(error)
{
   console.log(error); 
}
}
result();