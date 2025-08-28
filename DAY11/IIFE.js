(function demo(x,y){
    console.log("hi iife");
    console.log(x,y);
})(10,20);

(()=>{
    console.log("hi arrow");
    
})()

let a=(function(){
    console.log("hi fe");
    
})()