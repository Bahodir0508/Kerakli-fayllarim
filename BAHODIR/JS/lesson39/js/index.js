// DOM JS 
// DOM - DOCUMENT OBJECT MOBEL 

// console.log(document);
// console.log(top);
// console.log(window);

// HTML elementlarini js ga bog'lash 

/*
const box = {
	name: 'ELEMENT',
	run: function() {
		console.log('Fast runner...'); 
	}
}*/

// console.log(box);
// console.log(box.name);
// box.run();

// 1) tag yordamida
const h1Tags = document.getElementByTagName('h1');

console.log(h1Tags);
console.log(h1Tags[0]);

// 2) class yordamida 
const textBoxes = document.getElementByClassName('text-box');

console.log(textBoxes);

// 3) id yordamida
const idElement = document.getElementById('id-element')
console.log(idElement);

// 4.1) css selectorlari yordamida 
// (*, h1, p, .className, #IdName, [name="box"], .parent > .child)

const firstList = document.quertySelector('ul > li');
// const secondList = document.querySelector('ul > li:nth-child(2)');

console.log(firstList);

// 4.2) css selectorlar
const lists = document.quertySelectorAll('li');

console.log(lists); 