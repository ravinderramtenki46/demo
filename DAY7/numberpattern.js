let str=""
for(let i=1;i<=5;i++){
    for(let j=1;j<=5;j++){
        str+=j
    }
    str+="\n"
}
console.log(str);

let str1=""
for(let i=1;i<=5;i++){
    for(let j=1;j<=i;j++){
        str1+=j
    }
    str1+="\n"
}
console.log(str1);

// let str2=""
// for(let i=1;i<=5;i++){
//     for(let j=1;j=5-i;j++){
//         str2+=" "
//     }
//     str2+="\n"
// }
// console.log(str2);
let str2=""
for(let i=1;i<=5;i++){
    for(let j=1;j<=5-i;j++){
        str2+=" "
    }
    for(let k=i;k>0;k--){
        str2+=k
    }
    str2+="\n"
}
console.log(str2);

// let str3=""
// for(let i=1;i<=){
//      for(let j=1;j<=5;j++){
//         str3+=j
//         str3+=" "
//     }
// }
let str4="",space=8
for(let i=1;i<=5;i++){
    for(let o=1;o<=i;o++){
        str4+=o
    }
    for(let j=1;j<=space;j++){
        str4+=" "
    }
    space-=2
    for(let k=i;k>0;k--){
        str4+=k
    }
    str4+="\n"

}
console.log(str4);

for(let i=1;i<=5;i++){
    for(let j=1;j<=5;j++){
        document.writeln("*")
    }
    document.writeln("<br>")

    }
    document.writeln("hello")

// for(let i=1;i<=5;i++){
//     for(let j=1;j<=5-1;j++){
//         document.writeln()

//     }
// }

for(let i=1;i<=5;i++){
    for(let j=1;j<=i;j++){
       document.writeln(j)
    }
    document.writeln("<br>")
}


for(let i=1;i<=5;i++){
    for(let j=1;j<=5-i;j++){
       document.writeln(" ")
    }
    for(let k=i;k>0;k--){
       document.writeln(k)
    }
   document.writeln("<br>")
}
for(let i=1;i<=5;i++){
    for(let j=1;j<=5;j++){
        document.writeln(j)
    }
    document.writeln("<br>")
}

function demo(){
    for(let i=1;i<=4;i++){
         for(let j=1;j<=4;j++){
          console.log("*");
         }
         console.log(" ");
         
        }

    }
    demo()
