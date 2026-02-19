/*### 3️⃣ Promise with Error
📝 **Task:**  
Create a Promise that randomly either resolves with `"Success!"` or rejects with `"Error!"`.  
Handle both using `.then()` and `.catch()`.

💡 **Possible Outputs:**
```

Success!

```
or
Error!
*/

const mypromise =new Promise((resolve,reject)=>{
    setTimeout(()=>{
if(Math.random()<0.6)
{
     resolve("Success");
}
else{
 reject("Error!")
}
    },2000)
})
mypromise.then((res)=>{console.log(res);})
.catch((error)=>{console.log(error);})

