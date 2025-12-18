// Sehrli sonlarni topish
/*
let son = 101;
let yangiSon = '';

for(let i = son.length-1; i>-1; i--) {
	if(son[i] == 0 || son[i] == 1 || son[i] == 6 || son[i] == 8 || son[i] == 9) {
		if(son[i] == 0) {
			yangiSon+=0;
		}
		if(son[i]==1) {
			yangiSon+=1;
		}
		if(son[i] == 6) {
			yangiSon+=9;
		}
		if(son[i] == 8) {
			yangiSon+=8
		}
		if(son[i] == 9) {
			yangiSon+=6;
		}
	}

	else {
		break;
	}
}

if(yangiSon==son) {
	console.log(yangiSon + ' sehrli son');
}
else {
	yangiSon = 'bu sehrli son emas';
	console.log(yangiSon);
}
*/





let son = 101;
let yangiSon = '';
let newOn = '';

for(let i = 0; i<son; i++) {
		 console.log(i)
	if(i == 0 || i == 1 || i == 6 || i == 8 || i == 9) {
		if(i == 0) {
			yangiSon+=0;
		}
		if(i == 1) {
			yangiSon+=1;
		}
		if(i == 6) {
			yangiSon+=9;
		}
		if(i == 8) {
			yangiSon+=8
		}
		if(i == 9) {
			yangiSon+=6;
		}
	}

console.log()

