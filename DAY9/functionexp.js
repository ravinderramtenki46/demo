let a=function(){
    console.log("hello fun exp");
    
}
a()
//para and arg
let b=function (a,b){
    console.log(a,b);
    console.log(a+b);   
}
b(10,20)

//no para with arg
let c=function (){
    console.log("hello");
    console.log(arguments);
    console.log(arguments[0],arguments[1]);
     console.log(arguments[0]+arguments[1]);    
    
}
 c(10,20)
 c(30,40)

 //with para no arg
let d=function (a,b){
    console.log("hi");
    console.log(a,b);
    
    
}
d()

//less nmbr of arg more nmbrof para
let e=function (a,b,c,d,e){
    console.log(a,b,c,d,e);
    console.log(a,b);
    console.log(a+b);
    console.log(b-a);  
    console.log(arguments);
    console.log(arguments[0],arguments[1]);
     console.log(arguments[0]+arguments[1]);   
}
e(10,20)

//more no of arg less no of para
let f=function (a,b){
    console.log(a,b);
    console.log(a+b);
    console.log(arguments);  
    
}
f(10,20,30,40,50)

//return
let g=function demo6(a,b){
    console.log("ho hello");
    return a+b
    
}
console.log(g(10,30));

//this 
//var a=20
let h=function h(){
    var a=10
    console.log(a);
    console.log(this.a);
}
h()

let i=function (a){
    var a=20
    console.log(a);
    
}
i()

let j=function(){
console.log("prototype" in j);
}
demo()
var s=function demo(){
    console.log("demo me");
    
}
s()




