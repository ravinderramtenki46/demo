demo()//hoisting
function demo(){
    console.log("hi");
    
}
demo()

//para and arg
function demo1(a,b){
    console.log(a,b);
    console.log(a+b);   
}
demo1(10,20)

//no para with arg
function demo2(){
    console.log("hello");
    console.log(arguments);
    console.log(arguments[0],arguments[1]);
     console.log(arguments[0]+arguments[1]);    
    
}
demo2(10,20)
demo2(30,40)

//with para no arg
function demo3(a,b){
    console.log("hi");
    console.log(a,b);
    
    
}
demo3()

//less nmbr of arg more nmbrof para
function demo4(a,b,c,d,e){
    console.log(a,b,c,d,e);
    console.log(a,b);
    console.log(a+b);
    console.log(b-a);  
    console.log(arguments);
    console.log(arguments[0],arguments[1]);
     console.log(arguments[0]+arguments[1]);   
}
demo4(10,20)

//more no of arg less no of para
function demo5(a,b){
    console.log(a,b);
    console.log(a+b);
    console.log(arguments);  
    
}
demo5(10,20,30,40,50)

//return
function demo6(a,b){
    console.log("ho hello");
    return a+b
    
}
console.log(demo6(10,30));

//this 
var a=20
function demo7(){
    var a=10
    console.log(a);
    console.log(this.a);
}
demo7()

function demo8(a){
    var a=20
    console.log(a);
    
}
demo8(40)
console.log("prototype" in demo8);

