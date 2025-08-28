let a=()=>{
    console.log("hi arrow");
    
}
a()

//implicit arrow fun
let s=()=>console.log("hi implicit");
s()
let q=x=>console.log("hi "+x);
q(10)
let q1=x=>x;
console.log(q1(20));

// let q2(x,y)=>x+y
// console.log(q2(50,80));

//explicit fun
let d=()=>{
    return "hi"
}
console.log(d());
let d1=(x,y)=>{
    console.log(x,y);
    return x+y
    
}
// console.log(k1(10,30));
// let i1=(x,y,g,h)=>{
//     console.log(x,y,g,h);
//     return x+y
    
// }
// k1()

let d3=(x,y)=>{
    console.log(x,y);
    return x+y
    
}
console.log(d3(90,20,30,50,30,80));

console.log("prototype" in d3);

console.log("object.getprototypeof(a1)==>" in d3);

var b1=50
let r=()=>{
    var b1=90
    console.log(b1);
    console.log(this.b1);
    console.log(window.b1);
}
r()








