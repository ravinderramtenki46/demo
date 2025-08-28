//literal way
let obj={}
console.log(obj);

let obj1={
    name1:"Ravi",
    color:"Red",
    bname:"tata car",
    price:"1cr",
    seats:5
}
console.log(obj1);
console.log(obj1.name1);
console.log(obj1.price);

//new key
let obj2=new Object()
console.log(obj2);

//constructor//
let obj3=Object()
console.log(obj3);

//funtion constructor//
function demo(name1,id){
    console.log(this.name1=name1);
    console.log(this.id=id);
    
    
}
let a =new demo("Ravinder",46)
console.log(a);
console.log(demo);
// console.log();


let obj5={}
console.log(obj5);

//insertion//
obj5.name1="Ravinder",
console.log(obj5);

obj5.id="46",
console.log(obj5);

obj5.role="web dev",
console.log(obj5);

//updation// of value/
obj5.name1="Ravi",
console.log(obj5);

obj5.id="146",
console.log(obj5);

//delete//
delete obj5.name1,
console.log(obj5);

delete obj5.id,
console.log(obj5);

// let obj6={
//     name1:"Janvi",
//     id=466,
//     salary="5lpa"
// }
// console.log(obj6);


let obj7={
    name2:"Chinna",
    id:"satya",
    salary:50000,
    role:"devloper"

}
console.log(obj7);
console.log(Object.isSealed(obj7));
Object.seal(obj7)
console.log(Object.isSealed(obj7));

//updation//
obj7.name2="Nani"
console.log(obj7);


//insert is not possible//
obj7.address="hyd"
console.log(obj7);

//delete is not //
delete obj7.name2
console.log(obj7);

console.log(Object.isFrozen(obj7));
Object.freeze(obj7)
console.log(Object.isFrozen(obj7));

//updation is not poss//
obj7.name2="munna",
console.log(obj7);

//insertion  and delte is not possible
obj7.address="mumbai",
console.log(obj7);

//entries
let q=Object.entries(obj7)
console.log(q);
for(let i of q){
    console.log(i);
    
}





