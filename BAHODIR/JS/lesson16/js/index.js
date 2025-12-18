// TENARY , if else (SHART OPERATORLARI1);
/*
 let yosh = 25;
 let result = ''
 result = yosh >= 18 ? 'balog`atga yetgan' : 'bolag`atga yetmagan'
 console.log(result);

*/
////////////////////////////////////

/*

let yosh = 25; 
let result = ''
result = yosh >= 18 ? 'balog`atga yetgan' : 'bolag`atga yetmagan'
console.log(result);

*/

////////////////////////////////////

// 10 ga teng, kichik, katta

/*

let son = 10;

let result = son > 10 ? 'katta' : (son < 10 ? 'kichik' : 'teng');

console.log(result);

*/

/////////////////////////////////////// 5-a'lo, 4-yaxshi, 3-qniqarli, 2-qoniqarsiz;

/*

let son = 5;
let result = son === 5 ? 'a`lo' : (son === 4 ? 'yaxshi' : (son ===3 ? 'qoniqarli' : 'qoniqarsiz'));

console.log(result);

*/

////////////////////////////////////////////////////////////



//////////// IF , ELSE (SHART OPERATORLARI)

/*

let baho = 5;
let result;

if(baho > 30) {
	result = 18;
}
else if (baho === 0) {
	result = '00';
}

console.log(typeof result); // undefined

*/



// SIDEBAR OPEN && CLOSE

const sidebar = document.querySelector('.sidebar');
const toggle = document.querySelector('.toggle > ion-icon');

let isOpen = true;

toggle.onclick = function () {
    if (isOpen) {
        sidebar.className = 'sidebar close';
    }
    else {
        sidebar.className = 'sidebar';
    }
    isOpen = !isOpen;
}
