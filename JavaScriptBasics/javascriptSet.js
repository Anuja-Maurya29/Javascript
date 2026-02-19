// set ->Allow us to store unique values it can be primitiv or objects 
//duplicates are ignored
//set creation
const set1= new Set();
console.log(set1);
//1) add(element)->Adding element in set
set1.add(1);
set1.add(2);
set1.add(3);
console.log(set1);
//2)size->return the no of elements
console.log(set1.size);
//3)has(element)->check existance of elemt in set  return boolean
console.log(set1.has(3));
console.log(set1.has(8));
//4)delete (element)->delete elements from set
console.log(set1.delete(3));
console.log(set1);

//5 clear()->clear all elements from set
//console.log( set1.clear());


//6)size->return no of element 
console.log(set1.size);

//7)keys->Despite its name, returns an iterable of the values in the set.
console.log(...set1.keys());
//8)values->Returns an iterable of values in the set.
console.log(...set1.values());
//9)entries->Returns an iterable of [v,v] pairs for every value v in the set.
console.log(...set1.entries());
console.log(set1.entries());

set1.add(4);
set1.add(5);
console.log(set1);
//10)set iteration using forEach()
set1.forEach((element)=>console.log(element));
//11)set intersection->return common values ->A new Set object containing elements
//  in both this set and the other set.
const set2=new Set([10,20,3,4,5,30]);
console.log(...set1.intersection(set2));

//12)union ->A new Set object containing elements which are in either
//  or both of this set and the other set.
console.log(...set1.union(set2));
//13)diffrence ->A new Set object containing elements in this 
// set but not in the other set.
console.log(set1.difference(set2));
console.log(set2.difference(set1));

//14) isDissjointFrom ->true if this set has no elements in common with 
// the other set, and false otherwise.
console.log(set1.isDisjointFrom(set2));
//15)isSubsetOf() , isSupersetOf()

//16)symmetricDiffrence->A new Set object containing elements which are in either
//  this set or the other set, but not in both.
console.log(set1.symmetricDifference(set2));