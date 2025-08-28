for(let i=1;i<=5;i++){
    console.log("*");
    
}
let str=""
for(let i=1;i<=5;i++){
    str+="*"
}
console.log(str);


let str1=""
for(let i=1;i<=5;i++){
    for(let j=1;j<=5;j++){
        str+="*"
    }
    str1+="\n"
        
}
console.log(str1);

let str2=""
for(let i=1;i<=5;i++){
    for(let j=1;j<=i;j++){
        str2+="*"
    }
    str2+="\n"
}
console.log(str2);

let str3="",star=1
for(let i=1;i<=5;i++){
    for( let j=1;j<=5-i;j++){
        str3+="" 

    }
    for(let k=1;k<=star;k++){
        str3+="*"
    }
    str3+="\n"
    star+=2
}
console.log(str3);

// let str4="",star=1
// for(let i=1;i<=5;i++){
//     for(let j=1;j<=5-1;j++){
//         str4+=""
//     }
//     for(let k=1;k<star;k++){
//         str4+="*"
//     }
//     str4+="\n"
//     star+=3
// }
// console.log(str4);
let str4="",star1=1
for(let i=1;i<=5;i++){
    for( let j=1;j<=5-i;j++){
        str4+="" 

    }
    for(let k=1;k<=star;k++){
        str3+="*"
    }
    str4+="\n"
    star1+=2
}
console.log(str2);


let str6="",space=4,star6=1
for(let i=1;i<=9;i++){
    for(let j=1;j<=space;j++){
        str6+=" "
    }
    for(let k=1;k<=star6;k++){
        str6+="*"
    }
    str6+="\n"
    if(i<5){
        space--
        star6+=2
    }
    else{
        space++
        star6-=2
    }
}
console.log(str6);






