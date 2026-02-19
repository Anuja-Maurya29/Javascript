/* let's clear the basics:

1)Primitive types -> these are immutable  and stored by values
ex: string ="anuja", number=10, boolean =true/false
undefined , null,bigint

2)Non Primitive -> everthing else in js are objects. they are mutable 
  and stored by refrence.
  ex: Object, string array function date set map etc

3)Object->Obects are key value pairs of data 
ex : let person ={
name:"ANUAJ", age:21,
};
let person2 =person; ->both obj sagre same memory refrence

4) wrapper calsses-> temporary wrapper for objects to call methods on primitive
Boolean ->boolean, NUmber->number,String->string

internal working :-
primitive ->wraps to ->wrapper class object ->method calls ->
           then wrapprer obj destroyed->leaving only primitive
                                                         
*/
