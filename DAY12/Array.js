//literal//
let arr=[]
console.log(arr);

//new keyword//
let arr1=new Array()
console.log(arr1);

//constructor//
let arr2=Array()
console.log(arr2);

let arr3=[10,20,"hi",true,NaN,null,undefined,50n]
console.log(arr3);
console.log(arr3[2]);

let arr4=[]
console.log(arr4);
arr4.push(50,60,80)
console.log(arr4);

arr4.pop()
console.log(arr4);
arr4.pop()
console.log(arr4);

arr4.unshift(70,90)
console.log(arr4);
arr4.unshift("hello","ravi")
console.log(arr4);

arr4.shift()
console.log(arr4);
arr4.shift()
console.log(arr4);

console.log(arr4.length);

let arr5=[]
console.log(arr5);
arr5.push("Ravi","Ravinder");
console.log(arr5);


arr5.shift()
console.log(arr5);
arr5.shift()
console.log(arr5);
arr5.push("Ravi","R")

let arr6=[50,60,20,30,10]
console.log(arr6);
console.log(arr6.slice(2,3));
console.log(arr6);


console.log(arr6.splice(2,1,"Ravinder"));
console.log(arr6);

arr6.splice(4,1)
console.log(arr6);
// arr6.splice(0)
console.log(arr6);
console.log(arr6);

let arr7=[10,20,30,40,50,20,90]
arr7.splice(2,3,"Ravi")
console.log(arr7);

console.log(arr7.includes(90));
console.log(arr7.includes(100));
console.log(arr7.lastIndexOf(20));
console.log(arr7.indexOf(20));
console.log(arr7.indexOf(5));


let arr8=[10,20,30,40,50]
console.log(arr8);

for(let i of arr8){
    console.log(i);
    
}
for(let i in arr8){
    console.log(i);
    
}

// let a=arr8.reduce((acc,val))=>{
//     console.log(acc,val);
//     return acc+val
//     // console.log(arr8);
 
// }
// let b=arr9.reduce(acc,va)=>{
//     console.log(acc,va);
//     return acc+var
    
// },5
// console.log(b);

let arr10=[1,0,20,6,8,30,-1,40,50]
console.log(arr10);
let q=arr10.map((e,i)=>{
    console.log(e,i);
    return e-5;
    

})
console.log(q);

let r=arr10.filter((e)=>{
    return e>20
})
console.log(r);

console.log(arr10.sort());
let w=arr10.sort((x,y)=>{
    return x-y

})
console.log(w);

let arr11=[10,20,30,40,50]
console.log(arr11);

console.log(arr11.reverse());

let arr12=[[10,20]]
console.log(arr12);
console.log(arr12.flat(1));
console.log(arr12.flat(3));
console.log(arr12.flat(Infinity));

let a=arr11.entries()
console.log(a);
for(let i of a){
    console.log(i);
    
}
console.log(arr11);

let x=arr.find((e)=>{
    return e>30
})
console.log(x);

let arr15=[10,50,80]
let arr16=["Ravi","Ravinder","Ram","Janvi"]
console.log(arr15.concat(arr16));

console.log(arr15);
console.log(arr15.join());






































