/*
 filter,map , reduce , slice , splice ,
  shift , unshift push , pop ,length,indexOf,
 includes,flat , sort , reverse , find ,at,has,
 
 
 
 */

 //1)filter(callback function)->returns new array which pases test func
 const number=[13,54,24,36,23,43,35,6];
 console.log("Given Array:",number);
 console.log("odd no:",number.filter((num)=>num%2!=0));
 console.log("even no:",number.filter((num)=>num%2==0));
 //filter on string ->first convert string to array
 let str ="anuja";
 console.log(str.split("").filter((s)=> "anu".includes(s)).join(""));

 //2)map() -> perform the operation and returns new array  with transformed values
 const num1 =[2,4,6,8,10];
 console.log(num1);
 console.log(num1.map((num)=>num*2));
 let str2="Maurya";
 console.log(str2.split("").map((ch)=>ch.replace("a","j")).join(""));
 console.log(str2);

 //3)reduce(accumalator, currentValue)-> calls a cllback func to the elements
 // and return the resultant value of preceding operation
 const numbers=[0,1,2,3,4,5];
 console.log("reduce example");
 const initialValue=2;
 console.log(numbers.reduce((accumalator,currentValue) => accumalator+currentValue)); 

 //4)slice(start,end)-> slice out an peice of array 
 const num3 =[3,21,54,21,63];
 console.log(num3.slice(2));//start from 2 to end 
 console.log(num3.slice(0,3)); //end not included

 //5)splice(start,delete_count,add_items)
 const fruits=["apple","grapes","orange"];
 console.log(fruits.splice(1,1,"banana","cherry"));
 console.log(fruits);

 //6)shift()-> remove from start
 const num4=[100,10,20,30,40,50];
 console.log(num4.shift());
 console.log(num4);
 
 //7)unshift()-> add at front 
 const num5 =[4,6,8,10];
 console.log(num5.unshift(2));
 console.log(num5);

 //8)pop() ->remove at last
 const num6=[10,20,30,40,50,60];
 console.log(num6);
 console.log(num6.pop());
 console.log(num6);

 //9)push()->add at last
 const num7=[1,2,3,4,5,6,7];
 num7.push(8);
 console.log(num7);
 //length ->no of elements
 console.log(num7.length);
 
 //10)indexof()->returns index of that element
 console.log(fruits);
 console.log(fruits.indexOf("cherry"));

 //11)includes()-> check if it contains certain value or not 
 console.log(fruits.includes("cherry"));
 console.log(fruits.includes("kiwi"));

 //12)flat()->create new array from multi dimension array to one-d array
 console.log("flat example");
 const arr=[[1,2],[4,5,7,8],[9,11]];
const newarr= arr.flat();
 console.log(newarr);

 //13)sort()->sorts array elements on same array
 console.log("sort() example");
 newarr.sort();
 console.log(newarr);

 //14)toSorted() ->sort array and create new array
 console.log("toSorted() example");
 let num8=[24,34,21,7,23];
 const sorted =num8.toSorted();
 console.log(sorted);

 //15)reverse()-> return revese array elements
 console.log(num8);
 console.log(num8.reverse());

 //16)find(callback_func)-> returns the elemen gt that pass the test function
 let num10=[24,5,13,63,30];
 console.log("find func example");
 console.log(num10.find((num)=>num=80));

 //17) at()-> return element value at specified index
 console.log("elemet at index 2",num10.at(2));

 //18)has()-> set methods return true or false 
const set1 = new Set([10,20,30,40,50]);
 console.log(set1.has(20));
 