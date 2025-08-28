function demo(a,b,task){
    console.log(a+b);
    console.log(task);
    task(a,b)
    
    

}
demo(10,20,function(e,f)){

}

function demo3(a,b){
    console.log("hi");
    console.log(a,b);
    
    
}
// demo3(10,20,function(e+f))

function demo1(a,b,task){
    console.log(a,b,task);
    let s=task(a,b)
    console.log(s.next().value);
    console.log(s.next().value);
}
demo1(50,20,function * (e,f)){
    yield e+f
    yield "hi"
}