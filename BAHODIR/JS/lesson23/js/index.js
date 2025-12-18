// var bilan let farqi (o`zgaruvchilar e'lon qilish kerak) 
//Primitive: string , number, boolean, undufined, null
// Global va Local

//1,2,3,4,5,6,7,8,9,10
// For-000000000000000000000000000000


// 1-usul

let a = "*";

for (let i = 0; i <= 10; i++) {
	let s = a;

	for (let j = 1; j <= i; j++) {
		s += a;
	}

	console.log(s);
}

/*
// 2-usul

for (let i = 10; i >= 1; i--) {
	let s = '';

	for (let j = 10; j >= i; j--) {
		s += j;
	}

	console.log(s);
}

*/

/*

//For-0000000000000000000000000000000000000000000000

let c = 99;

if (true) {
	let a = 10;
	let c = 123;
	console.log(a); //10
	console.log(c); //123
} 

if (1) {
	c--;
	console.log(c); //98
}

c--;

console.log(c); //97

*/


// For-111111111111111111111111111111111111111111111111111111

/*
let k = 5;
let n = 8;

for (let i = 1; i <= n; i++) {
	console.log(k + 'soni-' + i + 'marta');
}

*/

//For-22222222222222222222222222222222222

/*
let a = 7;
let b = 15;

for (let i = a; i <= b; i++) {
	console.log(i);
}

*/

// For-33333333333333333333333333333333

/*

let a = 20;
let b = 1;

for (let i = a; i >= b; i--) {
console.log(i + 'ta');	
}

*/

// For-4444444444444444444444444444444444444

/*
let n = 10;
let price = 400;

for(let i=1; i<=n; i++) {
 	console.log(i + ' kg konfet ' + (i*price) + ' so`m');
}
*/

// For-55555555555555555555555555555555555555555

/*
let n = 10;
let price = 400;

for(let i=1; i<=n; i++) {
 	console.log((i/10) + ' kg konfet ' + (i*price) + ' so`m');
}
*/

// For-666666666666666666666666666666666666666666

/*

let n = 20;
let price = 500;

for(let i=12; i<=n; i+=2) {
	console.log((i/10) + ' kg konfet narxi ' + (i/10*price) + ' so`m');
}

*/

// For-7777777777777777777777777777777777777777777

/*
let a = 1;
let b = 10;
let k = 0;

for (let i = a; i <= b; i++) {
	k +=i; 
}
console.log(k +'-jami');
*/

// For-888888888888888888888888888888888888888888

/*
let a = 1;
let b = 3;
let k = 1;

for (let i = a; i <= b; i++) {
	k = k * i; 
}
console.log(k +'-jami');
*/

// For-999999999999999999999999999999999999999999999

/*
let a = 1;
let b = 3;
let k = 1;

for (let i = a; i <= b; i++) {
	k = k * i; 
}
console.log((k**2) +'-jami');
*/

// For-10.10.10.10.10.10.10.10.10.10.10.10.10.10.10

/*
let a = 4;
let k = 0;l


for (let i = a; i <= k; i++) {
	k = a / i; 
} 
console.log(k);
*/


// For-11.11.11.11.11.11.11.11.11.11

/*
let n = 5;
let S = 0;

for ( let i=n; i <=n; i++) {
	S += (n + i)**2; 
}

console.log('natija S:' + S);
*/		

// For-12.12.12.12.12.12.12.12.12.12.12.12.12.12

/*
let n = 4;
let S = 1;

for ( let i = 1; i <= n; i++) {
 	S *= (i+10)/10
}
console.log('Natija:',S);
*/

// For-13.13.13.13.13.13.13.13.13.13.13.13.13.13.13

/*
let n = 4;
let S = 0;
let k = 1;

for (let i = 1; i <= n; i++) {
  S += k*(i+10)/10
  k*=-1
 }

console.log('Natija:',S)
*/

// For-14.14.14.14.14.14.14.14.14.14.14.14.14.14.14;

/*
let n = 5;
let res= 0;

for(let i=1; i<=n; i++) {
	res += (2*i-1);
	console.log(res)
}
*/

// For-15.15.15.15.15.15.15.15.15.15

/*
let n = 5;
let a = 2;
let K = 1;

for(let i=1; i<=n; i++) {
	K *= a;
}

console.log(K);
*/

// For-16.16.16.16.16.16.16.16
// F-16
/*
let n = 5;
let a = 3;
let K = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 console.log(K);
}
*/

// F-17
/*
let n = 5;
let a = 2;
let K = 1;
let S = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 S += K; // 1 + 2 + 4 + 8 + 16 + 32 = 63
 console.log(K);
}

console.log("Yig'indi: " + S);
*/

// F-18
/*
let n = 5;
let a = 3;
let K = 1;
let S = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 S += ((-1)**i)*K;
 console.log(K);
}
console.log('S = ' + S);
*/


// F-19
/*
let n = 5; // 1*2*3*4*5 = 120
let K = 1;

for(let i=1; i<=n; i++) {
 K *= i;
}

console.log(K);
*/


// F-20
/*
// 1 + 1*2 + 1*2*3 + 1*2*3*4 = 33
let n = 4;
let K = 1;
let S = 0;

for(let i=1; i<=n; i++) {
 K *= i;
 S += K;
}

console.log(S);


// F-29

/*
n = 3
A = 1
B = 10

1,2,3,4,5,6,7,8,9,10
1_____4,4___7,7___10

1,4,7,10
*/

/*
let n = 20;
let price = 500;

for(let i=12; i<=n; i+=2) {
	console.log((i/10) + ' kg konfet narxi ' + (i/10*price) + ' so`m');
}
*/


//Domlaning bajarganlari---------------------------------------------------------------

// F-3
/*
let a = 6;
let b = 15;

for(let i=b-1; i>a; i--) {
 console.log(i);
}
*/


// F-4
/*
let price = 4000;

for(let i=1; i<11; i++) {
 console.log(i + ' kg konfet narxi: ' + i*price);
}
*/


// F-5
/*
let a = 40_000;

for(let i=1; i<11; i++) {
 console.log(i/10 + ' kg narxi: ' + i/10*a);
}
*/


// F-6
/*
let a = 40_000;

for(let i=12; i<=20; i+=2) {
 console.log(i/10 + " kg narxi: " + i/10*a);
}
*/


// F-7
/*
let a = 5;
let b = 8; // 5+6+7+8=26
let S = 0;

for(let i=a; i<=b; i++) {
 S+=i;
}

console.log(S);
*/


// F-8
/*
let a = 3;
let b = 5; // 3*4*5=60
let K = 1;

for(let i=a; i<=b; i++) {
 K*=i;
}

console.log(K);
*/


// F-9
/*
let a = 2;
let b = 4; // 2*2+3*3+4*4 = 29
let S = 0;

for(let i=a; i<=b; i++) {
 S += i*i;
}

console.log(S);
*/


// F-10
/*
// 1/1 + 1/2 + 1/3 + 1/4 = 1 + 0.5 + 0.333 + 0.25 = 2.083333
let n = 4;
let S = 0;

for(let i=1; i<=n; i++) {
 S += 1/i;
}

console.log(S);
*/


// F-11
/*
let n = 3;
let S = 0;
// 3*3 + 4*4 + 5*5 + 6*6 = 86

for(let i=0; i<=n; i++) {
 S += (n+i)**2;
}

console.log(S);
*/


// F-12
/*
let n = 4;
let K = 1;
// 1.1 * 1.2 * 1.3 * 1.4 = 2.4024

for(let i=1; i<=n; i++) {
 K *= (i+10)/10;
}

console.log(K);
*/



// F-13: 1-usul
/*
let n = 5;
let k = 1;
let S = 0;
// 1.1 - 1.2 + 1.3 - 1.4 + 1.5 = 1.3000000000000003

for(let i=1; i<=n; i++) {
 S += k*(i+10)/10;
 k = -k;
}

console.log(S);
*/


// F-13: 2-usul
/*
let n = 5;
let S = 0;

for(let i=1; i<=n; i++) {
 S += ((-1)**(i+1))*(i+10)/10;
}

console.log(S);
*/


// F-14
/*
let n = 11;
let S = 0;

for(let i=1; i<=n; i++) {
 S += (2*i - 1);
}

console.log(S);
*/


// F-15
/*
let n = 4;
let a = 5;
let K = 1;

for(let i=1; i<=n; i++) {
 K *= a;
}

console.log(a + ' ning ' + n + ' darajasi: ' + K);
*/


// F-16
/*
let n = 5;
let a = 3;
let K = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 console.log(K);
}
*/



// F-17
/*
let n = 5;
let a = 2;
let K = 1;
let S = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 S += K; // 1 + 2 + 4 + 8 + 16 + 32 = 63
 console.log(K);
}

console.log("Yig'indi: " + S);
*/



// F-18
/*
let n = 5;
let a = 3;
let K = 1;
let S = 1;

for(let i=1; i<=n; i++) {
 K *= a;
 S += ((-1)**i)*K;
 console.log(K);
}
console.log('S = ' + S);
*/


// F-19
/*
let n = 5; // 1*2*3*4*5 = 120
let K = 1;

for(let i=1; i<=n; i++) {
 K *= i;
}

console.log(K);
*/


// F-20
/*
// 1 + 1*2 + 1*2*3 + 1*2*3*4 = 33
let n = 4;
let K = 1;
let S = 0;

for(let i=1; i<=n; i++) {
 K *= i;
 S += K;
}

console.log(S);


// F-29

/*
n = 3
A = 1
B = 10

1,2,3,4,5,6,7,8,9,10
1_____4,4___7,7___10

1,4,7,10
*/





