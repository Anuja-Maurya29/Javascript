/* String Object is used to represent  and manipulate 
sequence of characters , represent data in text form  

*/
//string creation primitive and object
const string1="Anuja"; //->primitive string
const string2 = new String("Maurya");//->object
console.log(typeof(string1),string1);
console.log(typeof(string2),string2);

//String index are zero based
//1)string.charAt(index)->to access individual char
//first letter capital,form validation,detecting vowels,iterating char,data formatting
console.log(string1.charAt(3));
console.log(string1.charAt(20));//->out of range ""
console.log(string1[1]);
console.log(string1[20]);//->out of range ->undefined
console.log("cat"[2]);

//2)string.toUpperCase()-> convert string to uppercase returns new string
//caseInsensitive comaparison,consistent data storage, formatting ui, db comparision,
let sentence ="hello world!";
console.log(sentence.toUpperCase());

//3)string.toLowerCase() ->convert to lower case return new string
let company ="DOmsicle"
console.log(company.toLocaleLowerCase());

//4)string.trim()-> remove white space from both ends
//form validation,user input cleaning,loging system,search bar, file
 let msg="   hello    ";
console.log(msg);
console.log(msg.trim());
console.log(msg.trimEnd());
console.log(msg.trimStart());

//5)string.replace(pattern,replacement)->returns new string
let str1="hello world"
console.log(str1.replace("world","javascript"));
console.log(str1);


//6)replaceAll()->replace all ouccurance
let str2="hi ho hi ho hi";
console.log(str2.replaceAll("ho","hello"));
