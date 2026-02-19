// Varibale can store diffrent type of data 
// DATA TYPE ->1.Primitive , 2. Non Primitive
//1)NUMBER ->can store whole no as well as decimal no 
//number()
let a =10;
let b = 30.5;
console.log(a);
console.log(b);
console.log(typeof(a));
let string= Number("100");
console.log(typeof(string), string);


//2) STRING -> string is a peice of text enclose in "" or ''
let fname ="Anuja";
let lname= "Maurya";
console.log(fname + ""+ lname);
console.log(typeof(fname));

//3)BOOLEAN -> Theuy can only contains two values either true por false
//   used for checking conditions 
let bol1=false;
let bol2 =true;
console.log(bol1);
console.log(bol2);
console.log(typeof(bol1));

//4)NULL -> indicated absence of object treated as 
// falsy value will comparison 
let empty = null;
console.log(empty);
console.log(typeof(empty));

//5) UNDEFINED ->   It indicate the absence of value
// a variable that has not been assigned a valu1e is considerd
// undefind
let x;
console.log(x);
console.log(typeof(x));