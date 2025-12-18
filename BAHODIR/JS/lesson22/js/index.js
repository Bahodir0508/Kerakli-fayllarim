// do while operatori

/*

let k = 11;

do {
	console.log(k++)
} 

while (k < 11)

*/

// do-11111111111111111111111111111111111111111111111111111

/*

let n = +prompt("Naturla son kiriting");
let k = 0;
let res = 0;

while (k < n) {	
	k++;
	res += k;
}
	console.log(res)
// console.log(res);

*/

// do-222222222222222222222222222222222222222

/*

let n = +prompt("Naturla son kiriting");
let a = +prompt("Naturla son kiriting");

let i = 1;
let k = 0;

while (i <= n) {
		if (i % a === 0) {
			console.log(i)
			k++;
		}
		i++;
}

console.log(k + "ta songa bo'linadi");

*/

// do-33333333333333333333333333333333333

/*

let A = +prompt("natural sonni kiriting A");
let a = A;
let k = 0;

do {
	A = Math.floor(A / 10);
	k++;
}while( A !== 0);

console.log(a + "soni---" + k + "xonali");

*/

// do-44444444444444444444444444444444444444444444

/*

let A = +prompt("Natural son kiriting");
let a = A;
let k = 0;
let oxirgiRaqam = 0;

while (A !== 0) {
	oxirgiRaqam = A % 10;
	if(oxirgiRaqam === 2) {
		k++;
	}

	A = Math.floor(A / 10);

}

console.log(a + "sonida-" + k + "ta 2 soni bor")\

*/

// do-5555555555555555555555555555555555555555555555555

/*

let A = +prompt("Biletni raqamini kiriting");
let a = A;
let s = 0;

while( A !== 0) {
	s += A % 10; // 3
	A = Math.floor(A / 10);// 12
}

console.log(a + " sonining raqamlari yig'indisi: " + s);

*/

// do-666666666666666666666666666666666666666666666

/*

let A = +prompt("Bitta natural son o`ylang");
let a = A;
let s = 0;
let k = 0

while(A !== 0) {
	s += A % 10;
	A = Math.floor(A / 10);
	k++
}

if (k === s) {
	console.log("OK")
}
else {
	console.log("NOT")
}

*/

// do-77777777777777777777777777777777777777777777777777777

/*

let A = +prompt("natural son kiriting");
let a = A;
let s = 0;
let k = 0;


while(A !== 0) {
	s = A % 10; //3
	k = k*10 + s;
	A = Math.floor(A / 10); //12	
}

console.log(a + "sonini teskari---"+ k + "ga teng");

*/