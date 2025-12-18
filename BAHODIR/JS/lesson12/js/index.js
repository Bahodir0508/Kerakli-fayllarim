//b-4

/*
let a = 5;
let b = 3;

let natija = a > 2 && b <= 3 ;
console.log(natija);
*/

//b-5

/*
let a = 4;
let b = 5;

let natija = a >= 0 && b >= 0;
console.log(natija);
*/

//b-6

/*
let a = 5;
let b = 8;
let c = 18;

let natija = a <= b && b <= c;
console.log(natija);
*/

//b-7

/*
let a = 2; 
let b = 5; 

let c = 8;
let natija = (a < b && b < c) ||  (c < b && b < a) ; 
console.log(natija);
*/

//b-8

/*
let a = 11;
let b = 11;

let natija = a % 2 === 1 && b % 2 === 1;
console.log(natija);	
*/

//b-9

/*
let a = 10;
let b = 10;

// let natija = a % 2 === 1 || b % 2 === 1;
let natija = a % 2 === 0 && b % 2 === 0;

console.log(natija);	
*/

//b-10

// let a = 101;
// let b = 100;

// let natija = ( a % 2) !== (b % 2);
// console.log(natija);


// b-11

// let a = 11;
// let b = 14;

// let natija = a%2 === b%2;

// console.log(natija);

// b-12

// let a = 12;
// let b = 7;
// let c = 14;

// let natija = a > 0 && b > 0 && c > 0 ;

// console.log(natija);	

// b-13


// let a = -12;
// let b = -7;
// let c = 14;

// let natija = a >= 0 || b >= 0 || c >= 0 ;

// console.log(natija); 

// b-14

// let a = 12;
// let b = -3 ;
// let c = -101;

// let natija = a >= 0 && b < 0 && c < 0  //  
// 				||
// 			a < 0 && b >= 0 && c < 0
// 				||
// 			a < 0 && b < 0 && c >= 0;

// console.log(natija);

// b-15

// let a = -12;
// let b = 13;
// let c = 34;

// let natija = a >= 0 && b >= 0 && c < 0
// 				||
// 			a >= 0 && b < 0 && c >= 0
// 				||
// 			a < 0 && b >= 0 && c >= 0;

// console.log(natija);

// b-16

// let A = 12;

// let natija = A > 9 && A < 100 && A%2 === 0;

// console.log(natija); 

// b-17 

// let A = 212;

// let natija = A > 99 && A < 1000 && A%2 === 0;

// console.log(natija);

// b-18

// let a = 13;
// let b = 13;
// let c = 12;

// let natija = a === b || a === c || b === c;

// console.log(natija);

//b-19

// let a = -12345;
// let b = 12345;
// let c = 12364;

// let natija = a + b === 0 || a + b === 0 || b + c === 0;

// console.log(natija);

// b-20

// let A = 346;

// let a = A%10; //6 tini oladi
// let b = Math.floor((A%100)/10);  //4 tini oladi
// let c = Math.floor(A/100); //3 tini oladi

// let natija = a !== b && a !== c && b !== c;


// console.log(a); //6 tini oladi 
// console.log(b); //4 tini oladi
// console.log(c); //3 tini oladi
// console.log(natija); // true boladi


//b-21

// let A = 123;

// let a = A % 10 ;
// let b = ((A - a)/10)%10;
// let c = (A - 10*b - a)/100;

// let natija = c + 1 === b && b + 1 === a;

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(natija);

// b-22

//  let A = 234;

//  let a = A % 10 ;
//  let b = ((A - a)/10)%10;
//  let c = (A - 10*b - a)/100;

// let natija = c + 1 === b && b + 1 === a
// 				||
// 			c - 1 === b && b - 1 === a;

//  console.log(a);
//  console.log(b);
//  console.log(c);
//  console.log(natija);

// b-23 

// let A = 515;

// let a = A%10; // ohirgi beshni olib beradi
// let c = Math.floor(A/100); // birinchi 5 olib beradi 

// let natija = a === c; // 1 va ohirgi soni tengligini aniqlaydi

// console.log(a); //5 tini olib beradi 
// console.log(c); // 5 tini olib beradi 
// console.log(natija); // true