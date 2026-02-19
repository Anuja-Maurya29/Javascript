//setTimeout:setTimeout executes a function once after a specified delay (in milliseconds).
/*  
syntax-> setTimeout(function ,delay,param1,param2..)
*/


const name =document.getElementById("name");
const msg =document.getElementById("msg");

name.addEventListener("change",(event)=>{
    let Fname = event.target.value;
    setTimeout(()=>{
    msg.innerText=a+""+Fname
    },4000,a="Hello")
})

setTimeout(()=>{
    console.log("hello after 3 sec");
},3000);

//setInterval ->setInterval executes a function repeatedly at a fixed interval (milliseconds).
//syntax-> setInterval(function,delay ,param1,param2...)
let count =0;
let timer = setInterval(()=>{
count++;
console.log(count);
},1000)

if(count ===0)
{
    clearInterval(timer);

}
timer();