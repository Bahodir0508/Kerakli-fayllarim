
// IF ELSE SHARTLAR

// agar son musbat boʻlsa unga 1 qoʻshilsin
//agar son manfiy boʻlsa oʻsha sonni oʻzi 
//chiqarilsin
//1111111111111111111111111111111111111
/*

let a = 10;

if (a > 0) {
   a+=1;
}

 else {
  console.log(a);  
}


console.log(a);

*/


// AGAR SON MUSBAT BOʻLSA 1QOʻSHILSIN
//AGAR SON MANFIY BOʻLSA 2 AYIRILSI 
//2222222222222222222222222222222222

/*

let a = -10;

if(a > 0) {
  a+= 1;
}

else {
  a = a - 2;
}


console.log(a);

*/


// AGAR SON MUSBAT BOʻLSA 1QOʻSHILSIN
//AGAR SON MANFIY BOʻLSA 2 AYIRILSI 
//AGAR SON 0 BOʻLSA 10NI OʻZLASHTIRIB OLSIN
//3333333333333333333333333333333333333

/*

let a = -10;


if(a > 0) {
  a+= 1;
}

else if(a < 0) {
  a = a - 2;
}

else {
  a = 10;
}
  console.log(a);

*/

//3 ta berilgan shu sonlar orasida nechta musbat son borligini aniqlang
//44444444444444444444444444444444444444444444444444444444444

/*

let a = 11;
let b = -12;
let c = 128;

let k = 0;

if(a > 0) k++;
if(b > 0) k++;
if(c > 0) k++;

console.log('plus sonlar soni', k);

*/

//3 ta berilgan shu sonlar orasida nechta musbat son va nechta manfiy son borligini aniqlang borligini aniqlang
//5555555555555555555555555555555555555555

/*

let a = 11;
let b = -12;
let c = 128;

let k = 0;

if(a > 0) k++;
if(b > 0) k++;
if(c > 0) k++;

console.log('plus sonlar soni', k);
console.log('minus sonlar soni', 3-k);

*/

// 2ta son berilgan shu sonlarni kattasini aniqlovchi dastur yarating
//66666666666666666666666666666666666666666666666666

/*

let a = 12;
let b = 13;
let c = '';

if (a > b) {
	c = a;
}

else if (a < b) {
	c = b;
}
console.log('shu son katta',c);

*/

// 2ta son berilgan shu sonlarni kattasini aniqlovchi dastur yarating
//7777777777777777777777777777777777777777777777

/*

let a = -130;
let b = 130;

if (a >= b) {
	console.log('birinchi son katta');
}

else {
	console.log('ikkinchi son katta');
}

*/

// 2ta son berilgan shu sonlarni avval kattasini keyin kichigini chiqarilsin
//88888888888888888888888888888888888888

/*

let a = 132;
let b = 134;

if (a >= b) {
	console.log('birinchi son katta',a);
	console.log('ikkinchi son kichik',b);
}

else {
	console.log('ikkinchi son katta',b);
	console.log('birinchi son kichik',a);
}

*/

// A va B sonlari berilgan shu sonlarni shunday o'zgartirish keraki, A soni kichik B son katta bo'lsin
// A va B ning qiymati ekranga chiqarilsin
//9999999999999999999999999999999999999


/*

let a = 137;
let b = 136;

if (a >= b) {
	b = a;
	console.log('b soni katta',b);
	
}

else {
	a = b;
	console.log('a soni katta',a);
	
}

*/

// a va b sonlari berilgan agar o'zgaruvchi o'zaro teng bo'lmasa agar
//a va b o'zgaruvchilar yig'indisi o'zlashtirilsin
//agar teng bolmasa 0 0zlashtirilsin 
//a va b ning qiymati ekranga chiqarilsin
//10101010010101010101010101001010101010101010101

/*

let a = 137;
let b = -138;


if (a !== b) {
	a = a + b;
}

else {
	b = 0;
}

console.log(a);
console.log(b);

*/

// a va b sonlari berilgan agar o'zgaruvchi o'zaro teng bo'lmasa agar
//a va b o'zgaruvchilar kattasi o'zlashtirilsin
//agar teng bolmasa 0 0zlashtirilsin 
//a va b ning qiymati ekranga chiqarilsin
//11 11 111111111111111111111111111111111111

/*

let a = 137;
let b = 137;


if (a !== b) {
	if(a < b) {
		a = b;
	}
	
	//if(a > b) {
	//	a = b;
	//}

}

else {
	a = 0;
	b = 0;
}

console.log(a);
console.log(b);

*/


//3ta son berilgan shu sonlarni kichigini aniqlang ekranga chiqaring
//1212121212121212121212121121212

/*

let a = 8;
let b = 8;
let c = 8;
let d ='';

if (a < b && a < c) {
	d = a	;
}

else if (b < a && b < c) {
	d = b ;
}

else if (c < a &&  c < b) {
	d = c ;
 }

else {
	d = 0;
}

console.log(d);

*/

// UCHTA SON BERILGAN SHU SONLARNI oʻrtachasini toping
//1313131313131313131313133

/*

let a = 200;
let b = 10;
let c = 101;
let d = '';

if (a < b && a > c){
  d = a;
}

else if (a < c && a > b) {
  d = a;
}

else if (b < a && b > c) {
  d = b;
}

else if (b < c && b > a) {
  d = b;
}

else if (c < a && c > b) {
  d = c;
}

else{
  d = c;
}


console.log(d);

*/

//3ta son berilgan shu sonlarni avval kigini keyin esa 
//kattasini ekranga chiqarilsin
//1414141141414141414141414


//3ta son berilgan shu sonlarni yig'indisi eng kattasi bo'la 
// oladigan 2tasi ekranga chiqarilsin
//151515151515515151515155151

/*

let a = 12;
let b = 13;
let c = 14;

*/



//a,b,c sonlar berilgan agar berilgan sonlar o'sib borish 
//tartibida bo'lsa ikkilantirilosin
//aks holda teskari ishoraga almashtirilsin
//161616166161616161616161616


/*

let a = 3,
    b = 71,
    c = 15;
    

if (a < b && b < c) {
    a *= 2;
    b *= 2;
    c *= 2;  
}

else  {
    a = -a;
    b = -b;
    c = -c;  
}
  
console.log(a);
console.log(b);
console.log(c);

*/

//1717171717171171717171717117

/*

let a = 3,
    b = 11,
    c = 15;
    

if (a < b && b < c || a > b && a > c) {
    a *= 2;
    b *= 2;
    c *= 2;  
}

else  {
    a = -a;
    b = -b;
    c = -c;  
}
  
console.log(a);
console.log(b);
console.log(c);

*/

// 3ta son berilgan shu sonlarni 2tasi o'zaro teng. qolgan bittasi tartib raqami
//18181818188181818181818181818181818188181

/*

let a = 13;
let b = 13;
let c = 14;



if (a === b && a !== c) {
	c = 3;
}

else if (a === c && a !== b) {
	b = 2;
}

else if (b === c && b !== a) {
	a = 1;

}

else {
	console.log('o`zaro teng emas bu sonlar');
}

console.log(a);
console.log(b);
console.log(c);

*/


//4ta son  berilgan shu sonlar o'zaro teng 
//19191919191919191911919191911919


/*

let a = 13;
let b = 13;
let c = 12;
let d = 13;

if (a === b && a === c && a !== d) {
	d = 4;
console.log(d);
}

else if (a === b && a === d && a !== c) {
	c = 3;
console.log(c);
}

else if (a === d && a === c && a !== b ) {
	b = 2;
console.log(b);
}

else if (b === d && b === c && b !== a) {
	a = 1;
console.log(a);
}

else {
	console.log('3ta son o`zaro ten emas');
}

*/

//sonlar o'qida 3ta A,B,C, nuqtalari berilgan A nuqtaga eng yaqin nuqta va orasidagi masofa topilsin
//202020202020202020202202020220202022020202




