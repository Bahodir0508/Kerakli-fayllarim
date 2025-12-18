
const cardWrapper = document.querySelector('.card-wrapper');
const cardData = [
	'Card Title 1',
	'Card Title 2',
	'Card Title 3',
	'Card Title 4',
	'Card Title 5',
	'Card Title 6',
	'Card Title 7',
	'Card Title 8',
	'Mingbuloq IT Center',
	'Apple Corporation',
	'Instagram is messenger'
]

let html = '';
cardData.reverse().forEach(title =>{
	html +=`
		<div class="card">
			${title}
		</div>
	`
})

cardWrapper.innerHTML = html;