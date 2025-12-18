// const btnHi = document.getElementById(hi);
// let k = 1
// btnHi.oncliick = function() {
// 	console.log('salom java script');
// 	k = k + 1;
// }

// console.log('Salom Java Script File')
// alert('Salom Java Script')
// ------------------------------

const btnOn = document.getElementById('on');
const btnOff = document.getElementById('off');
const imglamp = document.getElementById('lamp');

let isOn = false;

btnOn.onclick = function() {
	if(!isOn) {
		imglamp.src = '../img/removed_on.png';
		isOn = true;
	}
}

btnOff.onclick = function() {
	if(isOn) {
		imglamp.src = '../img/removed_off.png'
		isOn = false;
	}
}