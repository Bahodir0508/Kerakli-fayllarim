// Jva Script Object tushunchasi 
//User, Book, Product, ..: key va value

/*
const user = {
	name: "Bahodir",
	age: 17;
	password: "bahodir2005",
	isAdmin: true,
	courses: ["html", "css", "js"],
	"hair color": "black",]
	hairColor: "yellow"
}

let a = [1,2,3];
console.log(typeof a);
console.log(typeof user);

// let property = prompt("User Hosasini kiriting");

console.log(user);
console.log(user.name);
console.log(user["age"]);
//console.log(user["property"]);
console.log(user.courses);
console.log(user["hair color"]);
*/


// Book, Loptop: 10 (topshiriq);

//let Book = prompt("Book Hosasini kiriting");

/*
const Book = {
	turi: "Badiiy",
	nomi: "mehrobdan chayon",
	muallif: "Abdulla Oripov",
	chiqganYili: "2005-yili",
	chiqganKuni: "20-avgust",
	"topsa bo`ladi": "Barcha viloyatlarda",
	nusxasi: "1000+ dan ortiq",
	narxi: "45.000 so`m",
	qoshimchaXizmatlar: "uygacha yetkazib berish tekin",
	bolalargaTasiri: "bolalarga salbiy ta`siri yo`q"
}


const Laptop = {
	turi: "hp",
	hotirasi: "512gb",
	ekrani: "garilla glas",
	tezkorXotira: "8gb",
	videoKarta: "4gb",
	narxi: "700$",
	holati: "ideal",
	chiqganYili: "2021",
	chiqganKuni: "12-aprel",
	qoshimchaXizmatlar: "uyga yetgakib berish har bir viloyat oralig`i 20.000 so`m",
}
*/


const book = {
	title: "JavaScript for beginner",
	imageUrl: "https://w7.pngwing.com/pngs/512/821/png-transparent-book-drawing-book-photography-material-clipart-book.png",
	definite: "This is book learning Web Programming",
	genre: "programming",
	currency: "$",
	price: 200,
	discount: 20,
	date: "12-06-2023",
	country: "USA",
	color: "black",
	copy: 1000,
	rating: 60,
	hashteg: ["programming","js","css","html","fron-tend",]
}

const bookElment = document.querySelector(".book");
bookElment.innerHTML = '<img src="' + book.imageUrl + '">';
bookElment.innerHTML += `<div class="price"><del>${book.currency}${book.price}</del> <br> <u>${book.currency}${book.price*(100-book.discount)/100}</u><div> `;
bookElment.innerHTML += `<h1 class="title">${book.title}</h1>`;
bookElment.innerHTML += `<p class="definite">${book.definition}</p>`;


let startCount = 9;
let r = book.rating;

if(r > 87) {
	startCount = 5;
}
else if(r > 70){
	 startCount = 4;
}
else if(r > 49){
	 startCount = 3;
}
else if(r > 20){
	 startCount = 2;
}
else if(r > 4){
	 startCount = 1;
}

bookElement.innerHTML += `<div class="star star-${startCount}">
						 	<b>★</b>
						 	<b>★</b>
						 	<b>★</b>
						 	<b>★</b>
						 	<b>★</b>
						 	</div>`

const book_2 = {
	title: "From 0 To Profession CSS. Advanced feautres of CSS",
	hashtag: ["programming","web","css","ui","site","style"]
}

const Laptop = {
	imageUrl:"https://image URL",
	brand: "hp",
	model: "envy x360",
	currency: "so'm",
	price: 5_000_000,
	ram: "8GB",
	videoCard: "4Gb",
	rom: "1TB",
	cpu: "Core i5",
	generation: 10,
	color: "silver",
	isOnStore: true
}

   