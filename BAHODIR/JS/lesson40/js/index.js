
const User = {
	name: 'Alisher',
	age: 18,
	run: function() {
		console.log('I am fast running');
	},

	sleep: () => {
		console.log('I am Sleeping');
	}
}

/*console.log(User); // => Barchasini chiqarib beradi ekranga.
User.run(); // => (I am fast running) => di chiqarib beradi ekranga. 
User.sleep();// => (I am Sleeping) => di chiqarib beradi ekranga.*/ 


const h1Tag = document.querySelector('.third');

console.log(h1Tag);

// Parent elemntni bola element orqali olish 
// console.log(h1Tag.parentElement);// Parentni barcha elemntini chiqarib beradi.

const parent = document.querySelector('.parent'); // => <h1 class="third">Bu h3 tegi</h1> di ekranga chiqarib beradi

/*
//console.log(parent);

// barcha bola elementini olish
console.log(parent.children); // => TMLCollection(5) [h1, h1, h1.third, h1, h1] di ekranga chiqarib beradi.

// faqat 1-bola elementni olish
console.log(parent.firstChild); // => <h1>Bu h1 tegi</h1> di ekranga chiqarib beradi.

// faqat oxirgi elementini olish
console.log(parent.lastChild); // => <h1>Bu h5 tegi</h1> di ekranga chiqarib beradi.

// oxirgi bola elementni olish
console.log(parent.lastElementChild); // => <h1>Bu h5 tegi</h1> di ekranga chiqarib beradi.
*/

// o'zidan keyingi qo'shni elementni olish
console.log(h1Tag.nextSibling);
console.log(h1Tag.nextElementSibling);// => <h1>Bu h4 tegi</h1> di ekranga chiqarib beradi.

// o'zidan oldingi qo'shni elementni olish
console.log(h1Tag.previousSibling); // => <h1>Bu h2 tegi</h1> di ekranga chiqarib beradi.
console.log(h1Tag.previousElementSibling); // => <h1>Bu h2 tegi</h1> di ekranga chiqarib beradi.

// console.log(parent.innerHTML);
// parent.innerHTML = '<input type="text">'
		// <h1>Bu h1 tegi</h1>
		// <h1>Bu h2 tegi</h1>
		// <h1 class="third">Bu h3 tegi</h1>
		// <h1>Bu h4 tegi</h1>
		// <h1>Bu h5 tegi</h1> // di chiqarib beradi ekranga.
// parent.innerHTML += '<input type="text">' 

parent.lastElementChild.innerText = "Bu content js tomonidan o'zgartirildi"

console.log(parent.innerText);// => // Bu h1 tegi
									// Bu h2 tegi
									// Bu h3 tegi
									// Bu h4 tegi
									// Bu content js tomonidan o'zgartirildi di ekranga chiqaradi.

// parent.innerHTML += `<h4>BU yangi qo'shilgan h4 element</h4>` // => 	// Bu h1 tegi
 																	 	// Bu h2 tegi
 																	 	// Bu h3 tegi
 																	  	// Bu h4 tegi
 																		// Bu content js tomonidan o'zgartirildi
