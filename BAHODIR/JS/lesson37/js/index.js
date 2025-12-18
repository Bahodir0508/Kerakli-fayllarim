// Hoisting, Arrow function

// Not hoisting
/*
console.log(a);
let a = 15;*/

// console.log(a);
/*
console.log(a);
var a = 15;*/

/*
run();

function run() {
	console.log('This is Runner function');
}*/

// run();

// named function
/*
function function_name() {

}

// Unnamed function
// run();

let run = function() {
	console.log('Salom Unnamed FUNCTION');
}

// console.log(run);
// console.log(typeof run);
// run();
// run = null;*/

// 1-usul; function = method
/*
function add(a, b) {
	return a + b;
}

console.log(add(12, 18));*/

// 2-usul
/*
const add = function(a, b) {
	return a + b;
}

console.log(add(12, 13));*/

// 3-usul; Arrow function

/*const add = (a, b) => {
	return a + b;
}

console.log(add(12, 18));*/
/*
const line = () => {
	return '______________________';
}
// console.log(line());

const dbl = a => {
	return a*2;
}

const dbl = a => a*2;

console.log(dbl(81));*/
/*
const add = (a, b) => a + b;

console.log(add(11, 19)); */

/*
const createArray = (a, b, c) => [a, b, c];

const array = createArray(5, 3, 8);
console.log(array)*/

/*
const User = (name, age, job) => {
	return { name, age, job }
}*/

/*
const User = (name, age, job) => ({ name, age, job});

const users = [
	User{'Bahodir', 18,'web'},
	User('Elbek', 15, 'front'),
]

console.log(users);*/

//Rec------------------------------------------------------------------------1
// 5! = 1*2*3*4*5
/*
const funct = N => {
	if(N > 1) {
		return funct(N-1)*N;
	}
	else {
		return 1;
	}
}

console.log(funct(5));
*/

//Rec------------------------------------------------------------------------3

// X = 4, N = 3 => X^3 = 64;
// X^N = X*X^N-1,  X^N-1 = X*X^N-2

/*
const PowerN = (X, N) => {
	if(N === 0) {
		return 1;
	}
	else {
		return X*PowerN(X, N-1)
	}
}

console.log(PowerN(4, 3));*/