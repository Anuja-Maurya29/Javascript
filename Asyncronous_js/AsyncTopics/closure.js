

// fetch('https://jsonplaceholder.typicode.90900com/posts')
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
//     return response.json();
//   })
//   .then((data) => {
//     console.log('Data fetched:', data);
//   })
//   .catch((error) => {
//     console.error('Fetch error:', error);
//   });
// const ap = async() => {

//     const d = await fetch('https://jsonplaceholder.typicode.com/posts');
//     console.log(await d.json(), 'datta');
// }

// ap()

//nesting of scope 
console.log("understanding scopes");
function outer(){
    let outervar ="i am  in outer scope";

    function inner(){
        let innervar ="i am at innerscope";
        console.log(outervar);
    }
    inner();
    // console.log(innervar);
}
outer();
const globalval =0;
function fun(){
    console.log("outer fun");
    const val1 =1;
    console.log(globalval);
        function innerfun (){
            console.log("inneer func");
            let val2 =2;
            console.log(val2);
            console.log(val1);
            console.log(globalval);

            function innermost(){
                const val3=3;
                console.log("innermost func");
                console.log(val3);
                console.log(val2);
                console.log(val1);
                console.log(globalval);

            }
            innermost();
        
        
        }
        innerfun();

}
fun();

// understanding closures 
console.log("understanding closures");
function outer1(){
let val1="i ma outer";
function inner1(){
    console.log(val1);
}
inner1();
}
outer1();

//set time out ex 
console.log("example");
for (var i = 1; i <= 3; i++) {
{
  setTimeout(function() {
    console.log(i);
  }, 1000);
}

}


function createCounter() {
  let count = 0; 

  return function() { 
    count++;
    console.log(`Current count: ${count}`);
  };
}

const counter1 = createCounter(); 
counter1(); 
counter1(); 

var a = 10
let b = 10
{
    a = 20
    let b = 20
}
console.log(a,b)
// a =20 b = undefined
// a=20 b=tDZ
// a=20 b=10
// a=20 b=10
const obj = {value: 5}

function fn1(x, y){
    x=30
    // 30 {x}
    y.value = 30
    // obj.value = 30
    // obj -> ref -> addres -> 543452365476
}
fn1(b, obj)
console.log(b, obj)
// b=20 obj =5
//b=30 obj=5
//b==20 obj=30


/**
 * Promises
 * clousers
 * async await
 * pass by ref & value
 * fetch api
 * 
 */
// const arr = [1,2,3]
// // const a = arr.forEach()
// const c = arr.map()
// // arr a c 

// "12345".slice()\
//

