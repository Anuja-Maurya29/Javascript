//Object methods 
//1)assign()->copy source obj to target object
obj1 ={
    fname:"Anuja",
    age:21
};
obj2={
    lname:"Maurya",
    city:"indore"
}
let  final =Object.assign(obj1,obj2);
console.log(obj1);
console.log(final);
console.log(obj1===final);

//2) Object.keys(object)-> return array of strings properties keys of object 
console.log("Object.keys ex:");
let obj={
    name:"Anuja",
    age:21,
    company:{
        cname:"Bestpeers",
        location:"Indore"
    }
};
console.log(Object.keys(obj));

//3)Object.values(object)->return values of keyed string objects
console.log("Object.values example");
let emp={
    name:"Anuja",
    age:21,
    company:{
        cname:"bestpeers",
        location:"Indore"
    }
};
console.log(Object.values(emp.company));

//4)Object.entries()-> return an array of key -value pair of object property
console.log("Object.entries() example");
console.log(Object.entries(emp));

//5)delete object.property_name->delete property sof object
delete emp.company.location;
console.log(emp);

//6) adding a property 
console.log("Adding property");
emp.company.area="vijay nagar";
console.log(emp);

//6) ...spread ->concat enumerable objects
let array1=[10,20,30,40,50];
let array2=[60,70,80];
console.log("...spread example");
console.log([...array1,...array2]);

