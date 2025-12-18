 // Strobogrammatik sonlar
// 0, 1, 8 
// 11, 69, 88, 96
// 101, 111, 181, 609, 808, 818, 888, 906, 916, 986
// 1001, 1111, 1691, 1881, 1961, 6009, 6119, 6699, 6889, 6969....

/*
function strobogramatik(number) {
	let strNumber = number + '';
	let str = '';

	for(let digit of strNumber) {
		switch(+digit) {
			case 0:
			case 1:
			case 8: str = digit + str; break;
			case 6: str = 9 + str; break;
			case 9: str = 6 + str; break;
			default: return false;
		}
	}

	if(str === strNumber) {
		return true
	}

	return false;
}

let number = +prompt('Natural sonni kiriting !');

for(let i=0; i<=number; i++) {
	if(strobogramatik(i)) {
		console.log(i);
	}
}
*/

//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
// Constructor function-----------------------------------------------------------

// const users = []
/*
function CreateUser(name, age, job, isAdmin) {
	return { name, age, job, isAdmin }
}

const users = [
	CreateUser('ALISHER', 18, 'web', true),
	CreateUser('BAHODIR', 20, 'full', false),
	CreateUser('ASILBEK', 22, 'android', true),
	CreateUser('IBROHIM', 24, 'designer', false)
];

console.log(users);
*/


//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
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


/*
function CreateUser(name, age, job) {
	// return {
	// 	name: name,
	// 	age: age,
	// 	job: job
	// }


	return {name, age, job }
}

const users = [
	CreateUser('ALISHER', 18, 'web'),
	CreateUser('ELBEK', 16, 'android'),
	CreateUser('BAHODIR', 24, 'manager')
]
console.log(users);
*/