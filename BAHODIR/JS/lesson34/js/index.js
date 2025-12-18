// VAZIFA------------------------------------------------------------1
// Uchta sondan eng kattasi aniqlovchi funksiya 
/*
function maxNumber(a,b,c) {
	let max = a;

	if(max < b) {
		max = b;
	}

	if(max < c) {
		max = c;
	}

	return max;
}

let result = maxNumber(459, 59, 1859);
console.log(result);
*/

// VAZIFA------------------------------------------------------------2
// Berilgan massivni eng kichik elementini aniqlovchi funksiya
// [5, 3, 8, 17] => 3
/*
function minElement(array) {
	let min = array[0];

	for(let i=1; i<array.length; i++) {
		if(min > array[i]) {
			min = array[i];
		}
	}

	return min;
}

let a  = [5, 3, 8, 17];
let minValue = minElement(a);
console.log(minValue);
*/

// VAZIFA------------------------------------------------------------3
// Berilgan massive qiymatlari yig'indisini aniqlovchi funksiya
// [5, 3, 8, 17];
/*
function sumArray(array) {
	let S = 0;

	for(let number of array) {
		S += number;
	}

	return S;
}

let a = [5, 3, 8, 17];
let result = sumArray(a);
console.log(result);
*/

// VAZIFA------------------------------------------------------------4
// Berilgan matn ichida nechta "a" harfi bor ekanligini aniqlovchi funksiya
// 'Salom bo'lajak dasturchilar' => 5 'a' harfi bor
/*
function countLatter(text, searchLetter) {
	let k = 0;

	for(let letter of text) {
		if(searchLetter === letter) {
			k++;
		}
	}

	return k;
}

let matn = "Salom bo'lajak dasturchilar";
let result = countLatter(matn, 'a');
console.log(result);*/
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------

//FUNKSIYAGA OID SODDA MASALALAR

// FUNCTION----------------------------------------------------------1
// Ihtiyoriy sonning 3-darajasini hisoblovchi PowerA3 nomli funksiya hosil qiling.
// PowerA3 funksiyasi orqali A, B, C haqiqiy sonlarining va D, E butun sonlarining 
// 3-darajasini hisoblovchi programma tuzilsin.
/*
function PowerA3(a) {
	return a**3;
}

let number = 5;
console.log(PowerA3(number));*/


// FUNCTION----------------------------------------------------------2
// Ihtiyoriy sonnning 2,3,4-darajasini hisoblovchi PowerA234 nomli funksiya hosil qiling.
// PowerA234 funksiyasi orqali A, B, C haqiqiy sonlarining 2,3,4-darajasi hisoblovchi programma tuzilsin.
// Funksiya prototipi quyidagicha bo'lishi mumkin: 
// void Power234(float,float*,float*,float*);
/*
function PowerA234(number) {
	let n2 = number**2;
	let n3 = n2*number;
	let n4 = n3*number;

	let result = [n2, n3, n4]

	return result;
}

let son = 3;
let darajalar = PowerA234(son);

console.log(darajalar);*/

// FUNCTION----------------------------------------------------------3
// 2 ta sonning o'rta arifmetigi va geometrigini hisoblovchi MEAN nomli funksiya hosil qiling.
// MEAN funksiyasi orqali A, B, C, D sonlaridan (A, B), (A, C), (A, D) juftliklarining o'rta arifmetigi va 
// geometrigini hisoblovchi programma tuzilsin. 
// void MEAN (float,float*,float*,float*) 

/*
function MEAN(x, y) {
	return (x + y)/2;
} 

let A = 10;
let B = 12;
let C = 14;
let D = 16;

console.log(MEAN(A, B));
console.log(MEAN(A, C));
console.log(MEAN(A, D));
*/

// FUNCTION----------------------------------------------------------4
// Teng tomonli 3 burchakning yuzasi va parametrini hisoblovchi Triangle nomli funksiya hosil qiling.
// Triangle funksiya orqali 3 ta teng tomonli uchburchakning perimetrini va yuzini hisoblovchi 
// programma tuzilsin.
// void Triangle(float,float*,float);

/*
function Triangle(x, y, t) {
	let p = (x + y + t)/2;
	let S = Math.sqrt(p*(p-x)*(p-y)*(p-t));
	let result = [p*2, S]; 	
	return result;
}

let A = 5;
let B = 5;
let C = 5;

console.log(Triangle(A, B, C));
*/

// FUNCTION----------------------------------------------------------5
// To'g'ri to'rtburchakning yuzini va parametrini uning qarama-arshi uchlari kooordinatasi orqali 
// hisoblovchi ReactPS funsiya hosil qiling.
// (x1, y1, x2, y2) to'g'ri to'rtburchakning qarama-qarshi uchlari.
// RectPS funsiya orqali 2 ta to'rburchak yuzi va perimetrini hisoblang.
// To'rtburchak tomonlari koordinatalar o'qiga parallel. Funksiya prototipi quyidagicha bo'lishi mumkin:
// void RectPS(int, int, int*, int*);

/*
function RectPS(a,b) {
	let p = a+b+c+d;
	let S = a*b;
	let result = [p*2, S]; 	
	return result;
}

let A = 15;
let B = 15;
let C = 15;
let D = 15;
console.log(RectPS(A, B, C, D));
*/

// FUNCTION----------------------------------------------------------6
// Natural sonning raqamlari soni va raqamlari yig'indisi hisoblovchi DigitCountSum nomli funksiya 
// hosil qiling. Bu funksiya orqali a, b, c, sonlarining raqamlari soni va yig'indisi hisoblovchi
// programma tuzilsin. 
// void DigitCountSum(int, int*, int*);

/*
function DigitCountSum(number) {
	let k = 0;
	let S = 0;

	while(number !== 0) {
		S += number % 10;
		number = Math.floor(number/10);
		k++;
	}

	return [k, S];
}

console.log(DigitCountSum(1233435));
*/

// FUNCTION----------------------------------------------------------7
// Butun musbat sonining raqamlarini teskari tartibda chiqaruvchi invertDigit nomli funksiya hosil qiling.
// Bu funksiya orqali a, b, c sonlarining raqamlari soni va yig'indisi hisoblovchi programma tuzilsin.
// void invertDigit (int);
// F-7:  325  =>  523

/*
// 1--------------------------------------------usul
function invertDigit(number) {
	let S = '';

	while(number !== 0) {
		S += number % 10;
		number = Math.floor(number/10);
	}

	return +S;
}
console.log(invertDigit(123));
*/

// 2--------------------------------------------usul
/*
function InvertDigit(number) {
	let invert = 0;

	while(number !== 0) {
		invert = invert*10 + number%10;
		number = number/10 | 0;
	}

	return invert;
}

const result = InvertDigit(345001);
console.log(result); //100543
*/

// 3--------------------------------------------usul

/*
function InvertDigit(number) {
	let strNumber = number + '';
	let invert = '';

	for(let digit of strNumber) {
		invert = digit + invert;
	}

	return invert;
}

const result = InvertDigit(3560);
console.log(result);*/


// FUNCTION----------------------------------------------------------8
// Kiritilgan K butun musbat sonining o'ng tarafiga (oxiriga) R raqamini (1 <= R <= 9) qo'shuvchi AddRightDigit 
// nomli funksiya hosil qiling. Funksiya prototipi quyidagicha bo'lishi mumkin:
// int AddRightDigit (int son, int raqam);
// F-8:  325, 7  =>  3257

// 1--------------------------------------------usul
/*
function AddRightDigit(number, digit) {
	return +(number + '' + digit);
}

const result = AddRightDigit(345, 6);
console.log(result);
*/
 
// 2--------------------------------------------usul

/*
function AddRightDigit(number, digit) {
	return number*10 + digit;
}

const result = AddRightDigit(3456, 7);
console.log(result);
*/

// FUNCTION----------------------------------------------------------9
// Kiritilgan K butun musbat sonining chap tarafiga (boshiga) R raqamini (1 <= R <= 9) qo'shuvchi AddLeftDigit 
// nomli funksiya hosil qiling. Funksiya prototipi quyidagicha bo'lishi mumkin:
// int AddLeftDigit (int son, int raqam);
// F-9:  325, 7  =>  7325

/*function AddLeftDigit (number, digit) {
	dig = digit+(number/1000)
	return dig*1000;
}

const result = AddLeftDigit(356, 2);
console.log(result);*/


// FUNCTION----------------------------------------------------------10
// Ikkita sonnning qiymatini almashtiruvchi Swap nomli funksiya hosil qiling. Swap funksiyasi orqali 
// A, B, C, D sonlaridan (A, B), (D, C) juftliklarining qiymatlarini almashtiruvchi  programma tuzilsin.
// Funksiya prototipi quyidagicha bo'lishi mumkin:
// void Swap (int*, int*);

// FUNCTION----------------------------------------------------------11
// FUNCTION----------------------------------------------------------12
// FUNCTION----------------------------------------------------------13
// FUNCTION----------------------------------------------------------14
// FUNCTION----------------------------------------------------------15
// FUNCTION----------------------------------------------------------16
// FUNCTION----------------------------------------------------------17
// FUNCTION----------------------------------------------------------18
// FUNCTION----------------------------------------------------------19
// FUNCTION----------------------------------------------------------20
// FUNCTION----------------------------------------------------------21
// FUNCTION----------------------------------------------------------22



// TOPSHIRIQ----------------------------------------------------------------------1
/*
const users = [
	{name: 'NOZIMJON', id: 0},
	{name: 'ELBEK', id: 1},
	{name: 'ASRORBEK', id: 2},
	{name: 'BEGZOD', id: 3},
	{name: 'ASILBEK', id: 4},
	{name: 'ALISHER', id: 5},
	{name: 'AZAMAT', id: 6},
	{name: 'BAHODIR', id: 7},
	{name: 'AHMADJON', id: 8},
	{name: 'JAHONGIR', id: 9},
	{name: 'SOHIBJON', id: 10},
]

function randomNumber() {
	let number = Math.random();
	let N = Math.round(number*10);


	return N; // 0..........10;
}

const randomId = randomNumber(7);

for(let user of users) {
	if(user.id === randomId ) {
		console.log(randomId);
		console.log(user);
		break;
	}
}

console.log(randomNumber());
console.log(name);
*/

// TOPSHIRIQ----------------------------------------------------------------------2
// AddRightNumber(123, 45); => 12345
// AddRightNumber(1234, 56); => 123456
// AddRightNumber(12345, 67); => 1234567
/*
function countDigit(number) {
	let k = 0;

	while(number !== 0)  {		
		number = number/10 | 0;
		k++;
	}

	return k;
}

function AddRightNumber(A, B) {
	return A*(10**countDigit(B)) + B;
}


const result = AddRightNumber(3456, 74);
console.log(result);*/


// Constructor Funksiya 
/*
const users = [
{
	name: 'ALISHER',
	age: 18,
	job: 'web dev.'
},
{
	name: 'ELBEK',
	age: 18,
	job: 'web dev.'
},
{
	name: 'BAHODIR',
	age: 18,
	job: 'web dev.'
}
]

function CreateUser(name, age, job) {
	const user = {
		name: name,
		age: age,
		job: job
	}

	return user;
}
*/



function CreateUser(name, age, job) {
/*	return {
		name: name,
		age: age,
		job: job
	}
*/

	return {name, age, job }
}

const users = [
	CreateUser('ALISHER', 18, 'web'),
	CreateUser('ELBEK', 16, 'android'),
	CreateUser('BAHODIR', 24, 'manager')
]
console.log(users);