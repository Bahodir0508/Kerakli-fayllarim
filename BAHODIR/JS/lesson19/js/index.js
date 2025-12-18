// Swich case - TANLASH OPERATORI

// 1-masala: RAQAM 5GA TENGLIGINI ANIQLASH

/*

let raqam = 5;
let result;

switch (raqam === 5) {
	case true: result = "besh"; break;
	case false: result = "bu 5 ga teng emas";
}

console.log(result);

*/

// 2-masala: RAQAM ANIQLASH

/*

let raqam = 0;
let result;

switch (raqam) {
	case 0:
		result = "nol";
		raqam = "nol = 0";
	case 1: result = "bir"; break;
	case 2: result = "ikki"; break;
	case 3: result = "uch"; break;
	case 4: result = "to`rt"; break;
	case 5: result = "besh"; break;
	case 6: result = "olti"; break;
	case 7: result = "yetti"; break;
	case 8: result = "sakkiz"; break;
	case 9: result = "to`qqiz"; break;
}

console.log(raqam);
console.log(result);

*/

// 1-7 gacha bo'lgan butun sonlar berilgan. Kiritilgan songa mos ravishda hafta kunlarini so'zda ifodalovchi 
// programma tuzilsin .
//CASE11111111111111111111111111111111111111111111

/*

let hafta = 4;
let result;

switch (hafta) {
	case 1: result = "DUSHANBA"; break;
	case 2: result = "SESHANBA"; break;
	case 3: result = "CHORSHANBA"; break;
	case 4: result = "PAYSHANBA"; break;
	case 5: result = "JUMA"; break;
	case 6: result = "SHANBA"; break;
	case 7: result = "YAKSHANBA"; break;
}

console.log(hafta);
console.log(result);

*/

//k butun son berilgan .Baho natyijalarini chiqaruvchi programma tuzing. ( 1-yomon 2-qoniqarsiz 3-qonqarli 
// 4-yaxshi 5-a'lo) Agar k soni 1-5gacha oraliqqa tegishli bo'lmasa  "xato" deb chiqsin
//CASE2222222222222222222222222222222222222222

/*

let baho = 7;
let result;

switch (baho) {
	case 1: result = "yomon"; break;
	case 2: result = "qoniqarsiz"; break;
	case 3: result = "qoniqarli"; break;
	case 4: result = "yaxshi"; break;
	case 5: result = "a'lo"; break;

	default: result = ("Xato bunday baho yo'q");
}

console.log(baho);
console.log(result);

*/


//oy raqmiberilgan .Kiritilgan oy qaysi faslga tegishli ekanligini aniqlang 
//CASE3333333333333333333333333333333333333

/*

let taqvim = 3;
let result;

switch (taqvim) {
	case 12: result = "qish"; break;
	case 1: result = "qish"; break;
	case 2: result = "qish"; break;
	case 3: result = "bahor"; break;
	case 4: result = "bahor"; break;
	case 5: result = "bahor"; break;
	case 6: result = "yoz"; break;
	case 7: result = "yoz"; break;
	case 8: result = "yoz"; break;
	case 9: result = "kuz"; break;
	case 10: result = "kuz"; break;
	case 11: result = "kuz"; break;

	default: result = ("Bunday oy yo'q");
}

console.log(taqvim);
console.log(result);

*/

//oy raqami berilgan shu oylarda nechta kun borligini anqlang
//CASE-444444444444444444444444444

/*

let oy = 12;
let result;

switch (oy) {
	case 12: result = "Dekabr 31"; break;
	case 1: result = "Yanvar 31"; break;
	case 2: result = "Fevral 28"; break;
	case 3: result = "Mart 31"; break;
	case 4: result = "Aprel 30 "; break;
	case 5: result = "May 31"; break;
	case 6: result = "Iyun 30"; break;
	case 7: result = "Iyul 31"; break;
	case 8: result = "Avgust 31"; break;
	case 9: result = "Sentiyabr 30"; break;
	case 10: result = "Oktyabr 31"; break;
	case 11: result = "Noyabr 30"; break;

	default: result = ("Bunday oy yo'q");
}

console.log(oy);
console.log(result,'kun');

*/

//A ,B son berilgan 
//a + b;
//a - b;
//a * b;
//a / b;
//CASE-555555555555555555555555555555555

/*

let a = 5;
let b = 12;

let amal = 2;
let result;

switch (amal) {
	case 1: result = a + b ; break;
	case 2: result = a - b; break;
	case 3: result = a * b; break;
	case 4: result = a / b; break;

	default: result = "bunday amal yo'q";
}

console.log(result);

*/

//
//CASE-66666666666666666666666666666666666666

/*

let a = 30;
let raqam = 2;
let birlik;
let result;


switch (raqam) {
	case 1: result = a / 10; birlik = 'destimetr'; break;
	case 2: result = a * 1000; birlik = 'kilometr'; break;
	case 3: result = a * 1; birlik = 'metr'; break;
	case 4: result = a / 1000; birlik = 'millimetr'; break;
	case 5: result = a / 100; birlik = 'santimetr'; break;

	default: result = "bundat o`lchov yo`q";

}

console.log(a + ' ' + birlik + ' = ' + result + 'metr');

*/

//
//CASE-777777777777777777777777777777777777777777

/*

let a = 300;
let raqam = 4;
let birlik;
let result;


switch (raqam) {
	case 1: result = a * 1; birlik = 'kg'; break;
	case 2: result = a / 1000000; birlik = 'mg'; break;
	case 3: result = a / 1000; birlik = 'gm'; break;
	case 4: result = a * 1000; birlik = 't'; break;
	case 5: result = a * 100; birlik = 's'; break;

	default: result = "bundat o`lchov yo`q";

}

console.log(a + ' ' + birlik + ' = ' + result + 'kg');

*/

//
//CASE-88888888888888888888888888888888888888888888888888888888

//
//CASE-999999999999999999999999999999999999999999999999999999

//
//CASE-1010101010101010101001010101010100101010010101010100101

/*

let Y = 's';
let K = 1;
let holat;

switch (Y) {
	case 's': 
		switch(K) {
			case 0: holat = "shimol"; break;
			case 1: holat = "g'arb"; break;
			case 2: holat = "sharq"; break;
			default: holat = "bunday komanda yo'q";
		}
		break;
	case 'j': 
		switch(K) {
			case 0: holat = "janub"; break;
			case 1: holat = "sharq"; break;
			case 2: holat = "g'arb"; break; 
			default: holat = "bunday komanda yo'q";
		}
		break;
	case 'q': 
			switch(K) {
			case 0: holat = "sharq"; break;
			case 1: holat = "shimol"; break;
			case 2: holat = "janub"; break; 
			default: holat = "bunday komanda yo'q";
		}
	break;
	case 'g': 
			switch(K) {
			case 0: holat = "g'arb"; break;
			case 1: holat = "janub"; break; 
			case 2: holat = "shimol"; break;
			default: holat = "bunday komanda yo'q";
		}
	break;

	default: holat = "bunday yo'nalish yo'q";
}

console.log(holat);

*/