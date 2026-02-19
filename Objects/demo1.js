let num=123,a=0;
// console.log(num.toString().split("").reduce((acc,cv)=> Number(acc+cv)));
while(num!=0)
{
a+=num%10;
num=Math.floor(num/10);
}
console.log(a);

let number=String(num); 