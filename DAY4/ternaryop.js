let a=100, b=20, c=30,d=50
let res=a>b?"a is gr":"b is gr"
console.log(res);

let res1=a>b?(a>c?"a is gr":"c is gr")
                  :(b>c?"b is gr":"c is gr")
console.log(res1);

let res2:a>b?(a>c?(a>d?"a is gr":"d is gr")
                     :(c>d?"c is gr":"d is gr"))
