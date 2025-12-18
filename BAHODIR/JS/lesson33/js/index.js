const usersTable = document.querySelector('.users-table');

const users = [
	{ name: "Bahodir", age: "18", job: "Fronted", isMeried: false},
	{ name: "Jahongir", age: "14", job: "Fronted", isMeried: false},
	{ name: "Jasurbek", age: "19", job: "Fronted", isMeried: false},
	{ name: "Sohibjon", age: "28", job: "Fronted", isMeried: true},
	{ name: "Ilhomjon", age: "23", job: "Fronted", isMeried: false},
	{ name: "Otabek", age: "24", job: "Fronted", isMeried: true},
	{ name: "Nozimjon", age: "15", job: "Fronted", isMeried: false},
	{ name: "Elbek", age: "16", job: "Fronted", isMeried: false},
	{ name: "Ahmadjon", age: "20", job: "Fronted", isMeried: false},
	{ name: "Sirojiddin", age: "21", job: "Fronted", isMeried: true},
]


let html = '<tr>';

for(let prop in users[0]) {
	html += "<th>" + prop + ":</th>";
}

html += '</tr>';

for(let user of users) {
	html += '<tr>'

	for(let prop in user) {
		if(prop === 'isMeried') {
			html += '<td class="dot-' + (user[prop] ? 'green' : 'red') + '"></td>';
		}
		else{
			html += '<td>' + user[prop] + '</td>';
		}
	}

	html += '</tr>';
}

usersTable.innerHTML = html;

