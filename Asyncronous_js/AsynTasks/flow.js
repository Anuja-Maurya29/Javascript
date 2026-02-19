console.log("understang event loop flow ");

console.log('1'); //1

setTimeout(() => console.log('timeout 1'), 0); //'6'

Promise.resolve().then(() => console.log('promise 1')); //'4'

console.log('2');// '2'

setTimeout(() => console.log('timeout 2'), 0); //'7'

Promise.resolve().then(() => console.log('promise 2')); '//5'

console.log('3'); //'3'

console.log("second flow");

async function test() {
  console.log('A');//1
  await Promise.resolve();
  console.log('B');//3
}
test();
console.log('C'); //2

/*
Given this snippet, fix it so that it prints in the correct order:\
Expected: `1 → 2 → 3 → 4`
 js
*/

console.log("snippet");
console.log(1);

setTimeout(() => console.log(4), 0);

Promise.resolve().then(() => console.log(3));

console.log(2);