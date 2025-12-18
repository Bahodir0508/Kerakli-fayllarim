// Skikl Operatorlari
// While - shart Operatorlari 

/*

let k = 1;

while (k < 10) {
	console.log('salom dunyo' + k);
	k++;
} 


*/

/*

let k = 1;
let m = 10;

while (k < 10 && m > 5) {
	console.log('salom dunyo' + k);
	k++;
	m--;
}

*/




// Sikl Operatorlari
// While - shartli sikl operatori
/*
let k = 1;

while(k < 10) {
 console.log('salom dunyo ' + k);
 k++;
}
*/




/*
let k = 1;
let m = 10;

while(k < 10 && m > 5) {
 console.log('salom dunyo ' + k);
 k++;
 m--;
}
*/





//// while-111111111111111111111111111111111111111111111111111111111111111111111 
/*
let A = 150;
let B = 4;

while(A >= B) {
 A -= B;
}

console.log(A)
*/



// while-222222222222222222222222222222222222222222222222222222222222
/*
let A = 150;
let B = 4;

let k = 0;

while(A >= B) {
 A -= B;
 k++;
}

console.log(k);
*/



// while-333333333333333333333333333333333333333333333333333333333333333333
/*
let N = 15;
let K = 8;

let k = 0;

while(N >= K) {
 N -= K;
 k++;
}

console.log('qoldiq:', N);
console.log('butun:', k);
*/



// Stringni Raqamga aylantirish
/*
let a = '4';

// 1-usul
//a = a * 1; // NaN - Not a Number (*, -, /)

// 2-usul
// a = Number(a);

// 3-usul
a = +a;

console.log(a);
console.log(typeof a);
console.log(a + 5);
*/


// Prompt


/*

let a = +prompt("1 dan 10 gacha son kiriting !");

while(a > 10) {
 a = +prompt("Boshqa kiriting (1..10) !");
}

console.log(a);

*/

//while-44444444444444444444444444444444444444444444444444444444444444

/*

let n = 27;
let k = 1;
let result;

while ( k < n) {
	k *=n;
}

if (k === n) {
	result = ("3 ning darajasi");
}

else {
	result = ("3 ning darajasi emas");
}

console.log(result);

*/

//while-4444444444444444444444444444444444444444444444444444444444444444444444
// ikkinchi usul

/*

let n = 81;
let k = 1;
let result;

while (k < n ) {
	let a = k;
	let i = 0;

	while (i < 2) {
		k += a;
		i++;
	}
}

if (k === n)  {
	result = "3 ning darajasi";
}

else {
	result = "3 ning darajasi emas";
}

console.log(result);

*/

// while-55555555555555555555555555555555555555555555


/*

let n = 1024;
let k = 1;
let K = 0;
let result;

while ( k < n) {
	k *= 2;
	K++;

}

if (k === n) {
	result = (K);
}

else {
	result = ("2 ning darajasi emas");
}

console.log(result +'-darajasi');


*/

// while-666666666666666666666666666666666666666666666666

/*

let n = 12;
let K = 1;

while (n > 1) {
	K *= n;
	n -= 2;
}

console.log(K);

*/

// while-777777777777777777777777777777777777777777777777777777

