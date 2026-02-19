// OPerators in js helps to evaluate expression
/* 
 types of operators :
 1)Airthmetic 
 2)logical
 3)comparison
 4)BItwise

*/
//1)Airthmetic (+,-,=,*,/,%,**)
console.log("Arithmatic Operators +,-,=,*,/,%,**");
let a = 2,b=3;
console.log("Addition:", a,"+",b,"=",(a+b));
console.log("Subtraction:", a,"-",b,"=",(a-b));
console.log("Multiplication:", a,"*",b,"=",(a*b));
console.log("Division:", a,"/",b,"=",(a/b).toFixed(3));
console.log("Modulus:", a,"%",b,"=",(a%b));
console.log("Exponenet:", a,"**",b,"=",(a**b));

//2)Increement/Decreement Operator(++,--) ->applicaple on oly variable not value
// let a = 2,b=3;
console.log("Increement/Decreement Operator ++,--");
console.log(a++,++a);//post ,pre
console.log(b--,--b);//post,pre
// console.log(++3);

//3) Assignment Operator(=)->assign right value to left variable
console.log("Assignment Operator");
b=30 ,a=2;
console.log(b);
console.log(a*=3); 

//4)Comparison operator(==,===,>,<,>=.<=,!=,!==)
console.log("Comparision Operator ==,===,>,<,>=.<=,!=,!==");
let c ="2";
b=2,a=3;
console.log("a=3,b=2,c='2'");
console.log("b==c",b==c);//type coercian
console.log("b===c",b===c);//strict equality
console.log(a!=b+1);//checks if not equal
console.log("3<2",a<b);
console.log("3>2",a>b);
console.log("2<=3",b<=a);
console.log("3>=2",a>=2);

//5)Bitwise OPerators(&,|,,^,~,>>,<<)->Binary Operations
console.log("Bitwise OPerators  &,|,,^,~,>>,<<");
//let c ="2";
console.log("a=3->0111,b=2->0010");
console.log("a&b",a&b);
console.log("a|b",a|b);
console.log("a^b",a^b);
console.log("~a",~a);
console.log("a>>b",a>>b);
console.log("b<<a",b<<a);

//6)Logical Operators(&&,||,!,??)
console.log("Logical Operators &&,||,!,??");
let a1="true",b1="false",c1;
console.log("true&&false",a1&&b1);
console.log("true&&true",a1&&a1);
console.log("true||false",a1||b1);
console.log("!true",!a1);
console.log("!false",!b1);
console.log("a1??b1",a1??b1);
console.log("a1??c1",a1??(c1+4));

//7) String Concat OPerator "+"
console.log("String Concat OPerator: +");
let fname="Anuja",lname ="Maurya";
console.log("Fullname:",fname +""+lname);

//8) typeOf operator ->  returns type of data
console.log("typeOf Operator ->returns type");
console.log(typeof(a));
console.log(typeof(fname)); 

//9) in operator ->return true in property present in specified obj
console.log("in operator");
const fruits=["mango","orange","grapes"];
console.log(fruits);
console.log("mango"in fruits);// need to specify index not value
console.log(12 in fruits);
console.log(2 in fruits);
    
//10)instanceof OPerator 
console.log("instanceof Operator only works witrh obj function or class");
