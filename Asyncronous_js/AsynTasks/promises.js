function createPromise(){
    return new Promise( function exe(resolve,reject){
        //write your asyn code here
        setTimeout(()=>{
          console.log("timer");//3
          resolve("hello");
        },3000);
    });
}
console.log("start") //1
let x =createPromise();
console.log("got promise"); //2
x.then(function f(res){
    console.log(res,"done");//3
})

