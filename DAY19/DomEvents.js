function demo(){
    console.log("hi hello tata bye ");
    alert("hello Ravi gd mrng") 
}
function randomcolor(){
    let b=document.body
    // console.log(Math.random()*255);
    let red=Math.round(Math.random()*255);
    let yellow=Math.round(Math.random()*255);
    let green=Math.round(Math.random()*255);
    b.style.backgroundColor=`rgb(${red},${yellow},${green})`
}
let rt=document.getElementById("rt")
let div=document.querySelector("div")
rt.onclick=(e)=>{
    let r=  Math.floor(Math.random()*20)
    console.log(r);

    for(let i=1;i<=10;i++){
        div.innerHTML+=`${r}*${i}=${r*i}`
        div.innerHTML+="<br>"
    }
    
}
// let btn=document.getElementById("btn")
// btn?.addEventListener("click", (e)=>){
//     console.log("hi event handler");
//     console.log(else.target);
    
    
// }
