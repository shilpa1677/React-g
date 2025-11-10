var h1=document.createElement("h1");
h1.innerHTML="hello world";
document.body.appendChild(h1)
//console.log(h1)     

for(let i=0;i<=10;i++)
{
    console.log(i);

}
const user=['ram','shyam'];
console.log(user);

const age=18
if(age<=18)
{
    console.log("adult")
}
else{
    console.log("minor")
}
const number=[1,3,4,5,56,7]
number.forEach(function(number){
    console.log(number)
})

const dnumber= number.map((number)=>{
    return number *2;
})
 console.log(dnumber)
 
    
