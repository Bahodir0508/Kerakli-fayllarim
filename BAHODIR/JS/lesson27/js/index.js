// string va Array 

/*
let name = "Alisher Obidov";
//Index: 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14
// Value: A l i s h e r  O b i d o v

console.log(name[0]);
console.log(name[name.lenght-1]);
console.log(name);
console.log(name.lenght);

for (let i=0; i<name.lenght; i++) {
	console.log(i+1 + '-belgi' + name[i]);
}
*/

/*
console.log(a);

console.log(i+1 + '-belgi:' + name[i]);


// Massive ichida massive

/*
let A = [1,2,3];
let B = [4,5,6];
let C = [7, [8.1,8.2,8.3]];

let a = [A,B,C];
//let a = [[1,2,3],[4,5,6],[7,8,9]]


console.log(a);
console.log(a[0]);

// let oxirgi = a[2];

*/



let people = [
	'Jahongir Tojimatov',
	'Bahodir Muhammadsoliyev',
	'Sohibjon Rahimov',
	'Gulshoda Xoldaraliyeva',
	'Fotima Bozorboyeva',
	'Dilafruz Qambaraliyeva',
	'Ilhomjon Tursunov'
] 

for (let i=0; i<people.length; i++) {
	let ism = people[i];
	let oxirgiHarf = ism[ism.length-1];

// Agar oxirgi harf "a" ga teng bo'lsa, u holda ayol kishi bo'ladi 

	if (oxirgiHarf === 'a') {
		console.log(ism);
	console.log(ism[ism.length-1])
	}
}



/*
let string = 'salom durbeka muhammadsoliyev bahodir';
let s = 0;

for (let i=0; i<string.length; i++) {
	if (string[i] == 'a') {
		s++;
	}
}

console.log(s)
*/

/*
let string = 'salom muhammadsoliyev bahodir';
let s = 0;

for (let i=0; i<string.length; i++) {
	if (string[i] == ' ') {
		s++;
	}
}

console.log(s+1)
*/

/*
let string = " ";
let s = 0;

for (let i = 0; i < string.length; i++) {
	if (string[i] == " ") {
		s++;
	}
	if (string[i] == "`") {
		s++;
	}
	if (string[i] == "!") {
		s++;
	}
	if (string[i] == "@") {
		s++;
	}
	if (string[i] == "#") {
		s++;
	}
	if (string[i] == "$") {
		s++;
	}
	if (string[i] == "%") {
		s++;
	}
	if (string[i] == "^") {
		s++;
	}
	if (string[i] == "&") {
		s++;
	}
	if (string[i] == "*") {
		s++;
	}
	if (string[i] == "(") {
		s++;
	}
	if (string[i] == ")") {
		s++;
	}
	if (string[i] == "-") {
		s++;
	}
	if (string[i] == "_") {
		s++;
	}
	if (string[i] == "=") {
		s++;
	}
	if (string[i] == "+") {
		s++;
	}
	if (string[i] == "/") {
		s++;
	}
	if (string[i] == "?") {
		s++;
	}
	if (string[i] == "{") {
		s++;
	}
	if (string[i] == "}") {
		s++;
	}
	if (string[i] == "[") {
		s++;
	}
	if (string[i] == "]") {
		s++;
	}
	if (string[i] == ";") {
		s++;
	}
	if (string[i] == ":") {
		s++;
	}
	if (string[i] == ",") {
		s++;
	}
	if (string[i] == ".") {
		s++;
	}
		if (string[i] == "|") {
		s++;
	}
}

console.log(s);
*/