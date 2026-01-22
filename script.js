// // console.log("Hello world");
// // var a=5; //global scope
// // var a=10;
// // console.log(a);

// // let b=20; //block scope
// // console.log(b)

// // const c=30; //block scope
// // console.log(c)

// // var a=10; //number
// // var str="Rekha" //string
// // var bool=true; //boolean
// // var un; //undefined
// // var nu=null; //null
// // var big=87453029605455n;
// // var symbol=Symbol("li");
// // console.log(typeof a);
// // console.log(typeof str);
// // console.log(typeof bool);
// // console.log(typeof un);
// // console.log(typeof nu);
// // console.log(typeof big);
// // console.log(typeof symbol);

// //Arithmetic operators
// var a=10;
// var b="20";
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);

// //Relational operators(<,>,<=,>=,==,!=,===,!==)
// var a=10;
// var b="20";
// console.log(a>b); //false
// console.log(a<b); //true
// console.log(a>=b); //false
// console.log(a<=b); //true
// console.log(a==b); //false
// console.log(a!=b); //true
// console.log(a===b); //false
// console.log(a!==b); //true

// //Logical operator(&&,||,!)
// a=true;
// b=false;
// console.log(a&&b);
// console.log(a||b);
// console.log(!a);

// var arr=[10,20,30,40];
// console.log(arr);
// console.lok;


// var obj={
//     name:"Rekha",
//     age:20
// }
// console.log(obj);
// console.log(typeof obj);

// //looping statements
// //for loop
// //for(initialization;CSSConditionRule;increment/decrement){
//     //statement
// for(let i=0;i<=10;i++){
//     console.log(i);
// }

// //while loop
// //while condition
// let i=1;
// while(i<=10){
//     console.log(i);
//     i++;
// }

// //do while
// //do{
//     //statement
// //}while(condition)
// i=1;
// do{
//     console.log('do.while'); 
// }while(i===0);

// for(let i=1;i<=10;i++){
//     if(i%2===0)
//         console.log(i)
//}
// let mark=90;
// if(mark>=90)console.log(" O Grade");
// else if(mark>=80)console.log(" A Grade");
// else if(mark>=70)console.log(" B Grade");
// else if(mark>=60)console.log(" C Grade");
// else if(mark>=50)console.log(" D Grade");
// else console.log(" Fail");

//switch
// let day=6;
// switch(day){
//     case 1:{console.log("sunday");
//          break;
//     }
//     case 2:{console.log("monday");
//          break; 
//     }
//     case 3:{console.log("tuesday");
//          break;
//     }
//     case 4:{console.log("wednesday");
//         break;
//     }
//     case 5:{console.log("thursday");
//         break;
//     }
//     case 6:{console.log("friday");
//         break;
//     }
//     case 7:{console.log("saturday");
//         break;
//     }
//     default:{console.log("invalid input");
//          break;
//     }
//}
// mark=80;
// let result=(mark>=90)?"O Grade":(mark>=80)?"A Grade":(mark>=70)?"B Grade":(mark>=60)?"C Grade":(mark>=50)?"D Grade":"Fail";
// console.log(result);
//  add(10,20);
// function add(a,b){
//     c=10;
//     console.log(a+b+c);
// }
 

// //arrow function
// var add=(a,b)=>{
//     console.log(a+b);
// }
// add(10,20)

// console.log(z);
// var z;

//Spread operator
// var arr1=[10,20,30];
// var arr2=[...arr1,40,50,60];
// console.log(arr2);

//Destructing operator
var[m1,m2,m3,m4,m5]=[89,90,99,96,87]
console.log(m1);
console.log(m2);
console.log(m3);
console.log(m4);
console.log(m5);

var{name,age,Dept,marks}={
    name:"Rekha",
    age:24,
    Dept:["CSD","CSE"],
    marks:{
        Mern:90,
        Java:80,
        C:90
    }
}
console.log(name);
console.log(age);
console.log(Dept);
console.log(marks);
    
