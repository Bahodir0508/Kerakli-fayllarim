// Mantiqiy operatorlar
// Yoki ( // ), Emaas ( ! )

let age = 24;
let jins = 'ayol';
let address = 'Toshkent';

// yoki balog'atga yetgan yoki ayol kishi

let result_1 = age < 18 || jins === 'ayol';

// yoki balog'atga yetgan yoki ayol kishi u NAMANGANLIK

let result_2 = age < 18 || jins === 'ayol' && address === 'NAMANGAN';

console.log(result_1); // true
console.log(result_2); // false

// M
// 2 ta son berilgan hech  bo'lmaganda 1 tasi juft
// 17 76
// 18 77
// 18 20

/*
let a = 17;
let b = 76;
let result = a%2 === 0 || b%2 === 0;

console.log(result); //	true

*/

// Emas 
// A soni 20 ga teng emas

let A = 6;
let result = A !== 10;

console.log(result); // true

// 10 dan kichik emas 

let kichikEmas = !(A < 10);

console.log(kichikEmas); // false
console.log(result); // true

let holat = true;

console.log('holat', !holat); // holat false
console.log('0!', 0!); // falsely: 0, null, underfined,''
console.log('!1', !1); 	// truly: 1, -4, 0.6, 'a', 'durbek'



