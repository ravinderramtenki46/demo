function * demo(){
    console.log("hello gen fun");
    yield "gen1"
    yield "gen2"
    console.log("hello gen fun2");
    yield "fun2 gen1"
    
    
}
let a=demo()
console.log(a.next().value);
console.log(a.next().value);
a.next().value;
console.log(a.next().value);

let b=function * demo(){
    yield "html"
    yield "css"
    yield "js"
    yield "java"

}
let x=b()
console.log(x.next().value);


//no para with arg
let c=function (){
    console.log("hello");
    yield "hi"
    console.log(arguments);
    console.log(arguments[0],arguments[1]);
     console.log(arguments[0]+arguments[1]);    
    
}
let b=
