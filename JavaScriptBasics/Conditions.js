// codintional statement 
//if-else, else if, switch, ternary 

//if else  votting application 

let person1 = 25,person2 =16;
function Votting(age){
if(age>=18)
{
    return true;
}
else{
    return false;
}
} 
console.log( "Person one is ",Votting(person1)?"Eligible":"Not Eligible");
console.log( "Person two is ",Votting(person2)?"Eligible":"Not Eligible");

// rating app else if 
let stars=3;
if(stars===5)
{
    console.log("5star");
}
else if(stars===3){
    console.log("3star");
}
else{
    console.log("Low stars");
}

console.log("SWitch case");
let profile ="anuja"
switch(profile){
    case "student":
        console.log("//studentpage");
        break;
        case "admin":
        console.log("//admin page");
        break;
        default:
            console.log("fraud");
            break;
}

console.log("Ternary operator");
let user = "anuja";
user="tanvi"
function islogin(temp){
if(temp==="anuja")
{
    return true
}
else{
    return false
}
}
console.log(islogin(user)?"logged in":"pls login ");