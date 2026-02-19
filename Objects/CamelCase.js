let str="anuja";
console.log(str.toUpperCase());
console.log(str.charAt(0).toUpperCase().concat(str.slice(1)));
let str2="anuja maurya";
console.log(str2.split(" ").map((word)=>word.charAt(0).toUpperCase()+word.slice(1)).join(" "));