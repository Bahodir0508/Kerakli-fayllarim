const tableTag = document.querySelector('table');
const tdTag = document.querySelector('td');
const trTag = document.querySelector('tr');
const trTags = document.querySelectorAll('td');

const randNumber = () => Math.round(Math.random()*255)

for(let i=0; i<trTags.length; i++) {
	const red = randNumber()
	const green = randNumber()
	const blue = randNumber()

	trTags[i].innerText = (i+1);
	trTags[i].style.background = "rgb(" + red + "," + green + "," + blue + ")";
}
