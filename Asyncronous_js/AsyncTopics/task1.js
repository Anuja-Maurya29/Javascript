// Time: 60 minutes

// 1. DOM + Callbacks + Array Methods (20 Marks)
// Implement a small webpage that:

// Has an input field and a button “Add Task”.
// When the user enters a string and clicks the button → the string should be added to a list below.
// Use querySelector, addEventListener, and createElement.
// Use map or forEach to render the list after each addition.
// Marking Scheme:

// DOM selection & event listener → 5
// Correct rendering logic → 5
// Array method usage → 5
// Clean code & readability → 5
// 2. Async + Event Loop + Fetch (20 Marks)

let inputfeild =document.querySelector("#input");
let add = document.querySelector("#add");
let taskList = document.querySelector("#taskList");
let tasks =[];
inputfeild.addEventListener("change",(event)=>{
      
       tasks.push(event.target.value);
      
    })
add.addEventListener("click",(event)=>{
    inputfeild.value= "";
    
   tasks.forEach((element)=>{
    let item = document.createElement("li");
    
        item.innerText =element;
        taskList.appendChild(item);
       
   })
})
// function clear(){
//     let inputfeild = document.querySelector("#input");
//     inputfeild.innerText="";
// }