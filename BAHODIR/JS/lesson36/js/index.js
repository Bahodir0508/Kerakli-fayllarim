// Recurse function









  
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------
// 1 dan 100 gacha bo'lgan sonlarni chiqarish

/*
function loop(k) {
	console.log(k++);

	if(k < 11) {
		loop(k);
	}
}

loop(1); // 1..10
console.log('__________________________________:)');
loop(5); // 5..10*/


// VAZIFA-----------------------------------------------------------------1
// loop(a, b) a...b oraliqdagi sonlarni chiqaruvchi recurse funksiya tuzish
/*
function loop(a, b) {
	console.log(a++);

	if(a <= b) {
		loop(a, b);
	}
}

loop(1,13);*/

// VAZIFA-----------------------------------------------------------------2
// loop(a, b) [a, ..., b] qiymatlardan iborat massivni qaytaruvx=chi funksiya tuzish

/*
function loop(a, b, array) {	
	array[array.length] = a++;

	if(a <= b) {
		return loop(a, b, array);
	}
	else {
		return array;
	}
}

const massive = loop(1, 13, []);
console.log(massive);*/