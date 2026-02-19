//js form validation
//document.forms-> returns collection of all forms
/*
#ways to access forms
1.index[]
2.name

  */
//  let x = document.forms[0];
 let x = document.forms["myform"];
 console.log(x);
 const form =document.getElementById("myform");
 const fanme = document.getElementById("fname");
 const lname =document.getElementById("lname");
 const email = document.getElementById("email");
 const btn = document.getElementById("btn");
 form.addEventListener("submit",(e)=>{
  e.preventDefault();
  if(fname.value.trim()===""||email.value.trim()==="")
  {
    alert("All feild are required");
  }
  return false;
 })
