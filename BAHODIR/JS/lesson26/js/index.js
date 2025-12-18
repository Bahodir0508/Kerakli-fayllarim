// Massive hususiyatlari

/*
let a = [];
let b = [1,2,3,4,5,6];

// a[0] = 5;
// a[2] = 27;
// a[3] = 100;

for (let i = 0;i < 10; i++) {
	a[i] = i + 1;
}

console.log(a+1);
console.log(b);
*/


//	Massive hususiyatlari----------------------------

/*
let arr = [10,20,30,40,50,60,70,80,90];
let html = '';
let S = 0;

for (let i = 0; i , arr.length;  i++) {
	html += '<div class="card">' + (i+1) + '-mahsulot narxi:</br>'
	+ arr [i] + '$</div>';
	S += arr[i];
}

document.querySelector('.card-wrapper').innerHTML = html;
document.querySelector('.price').innerHTML = "Umumiy mahsulot narxi:" + S + '$';

console.log(S);
*/


// Array-111111111111111111111111111111111111111111111111111111

/*
let a = []
let n = 10;

for (let i=0; i<n; i++) {
	a[i]= 2*i+1;
}

console.log(a);
*/

// Array-2222222222222222222222222222222222222222222222222222222

/*
let a = []
let n = 10;

for (let i=0; i<n; i++) {
	a[i]= 2**i;
}

console.log(a);
*/

// Array-33333333333333333333333333333333333333333333333333333333333

// Array-77777777777777777777777777777777777777777777777777777777777

// Array-8888888888888888888888888888888888888888888888888888888888888

/*
let a = [1,2,3,4,5,6,7];
let k=0;

for (let i=0; i<a.length; i++) {
	if(a[i]%2===1){
		k++;
	} 

}
console.log(a);
console.log(k);

// Array-999999999999999999999999999999999999999999

/*
let a = [1,2,3,4,5,6,7];
let k=0;

for (let i=0; i<a.length; i++) {
	if(a[i]%2===0){
		k++;
	} 

}
console.log(a);
console.log(k);
*/

// Array-10.10.10.10.10.10.10.10.10.10.10.10.10.10

/*
let n = [4,5,7,8,6,9];
let k = [];
let a = 0;



for (let i=0; i<n.length; i++) {
	if (n[i]%2 === 0) {		
		k[a++]  = n[i];
	}
}
for (let i=n.length; i>=0; i--) {
	if (n[i]%2 === 1) {
		k[a++] = n[i];
	}	
}	
console.log(k); 
*/

//Array-11.11.11

/*
let a = [4,5,7,8,6,9,11,21,54];
let b = [];
let k = 0;
let K = 3;

for (let i=1; i*K<a.length; i++) {
	b[k++] = a[i*K];
}
 
console.log(b);
*/

// Array-12.12.12.12.12.12

/*
let a = [4,5,7,8,6,9,11,21,54];
let b = [];
let k = 0;

for (let i=0; i<a.length; i+=2) {
	b[k++] = a[i];
}

console.log(b);
*/

// Array--------------------------------------------------13

/*
let a = [4,5,7,8,6,9,11,21,54];
let b = [];
let k = 0;

for (let i=1; a.length-i>0; i+=2) {
	b[k++] = a[a.length-i];
}

console.log (b);
*/

// Array--------------------------------------------------14







//Array--------------------------------------------------18
// JavaScript "break" va "continue";

/*
let a = [40,5,7,8,6,9,11,21,54];
let result = 0;

for (let i=0; i<a.length-1; i++) {
	if (a[i] < a[a.length-1]) {
		result = a[i];
		break;
	}
}

console.log(result);
*/

//Array--------------------------------------------------19





/*
// continue----------------------------------

let k = 10;

for (let i=1; i<=k; i++) {
	if (i===5) {
		continue;
	}
	console.log(i/(i-5));
}
*/