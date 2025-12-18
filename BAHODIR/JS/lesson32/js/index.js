// ES-6
// ES - ECMA Script
// Google Chorome: V8
// Apple Safari: Ch

// ES-1, ... ES-6,..., ES-12, ES-13, ES-2021, ES-2022
// var, const - ES-1

// ES-5

/*
const number = Number(prompt("Raqam kiriting !"));
console.log(typeof number);

// ES-6
const number = +prompt("Raqam kiriting !");
*/

// ES-5 
/*
let name = prompt("Ismingizni kiriting !");
let result = "Salom mening ismim:" + name + " Qayerdansiz ?";
console.log(result);

// ES-6
let name = prompt ("Ismingizni kiriting !");
let result = `Salom mening ismim ${name} .Qayerdansiz ?`;
console.log(result);
*/

// ES-6

/*
const numbers = [5,2,4,5];

for(let i=0; i<numbers.length; i++) {
	console.log(numbers[i]);
}
*/

// Primitive: number, string, boolen, null, undefined
// Reference: array, object, function

// ES-6: for in, for of

/*
const numbers = [5,2,4,5]; // iterable
// Index:        0 1 2 3

let s = 0;
*/


//console.log(typeof numbers); // object

/*
for(let index in numbers) {
	console.log(index, numbers[index]);
}
*/

/*
for(let number of numbers) {
	console.log(nuber);
	s += number;
}

console.log(s);
*/

// non iterable
// Object, propety(key): name, age; value: "bahodir", 22

/*
const User = {
	name: "bahodir",
	age: 17,
	isAdmin: true,
	hairColor: "black",
	email: "bahodir1234567890",
	password: "123.123"
}

/*
console.log(numbers[0]);
console.log(User.name);

// dynamic
console.log(User["hairColor"]);

console.log(typeof User);

//Mumkin emas
for(let val of User) {
	console.log(val);
}

*/