// 1.  Massive eng kichik qiymatini aniqlash,
//  [2, 1, 4, 3]   =>  1
/*
let a = [2,1,4,3];
let bosh = a[0];

for(let i=1; i<a.length; i++){   
    if (bosh > a[i]) {
        bosh = a[i];
    }
}
console.log(bosh);
*/

// 2.  Massive eng katta qiymatini va uning indexini aniqlash,
//  [2, 1, 4, 3]   =>  4 raqami 2-indexda joylashgan
//   0  1  2  3
/*
let a = [2,1,4,3];
let bosh = a[0]
let k = 0;

for(let i=1; i<a.length; i++){    
    if (bosh < a[i]) {
        bosh = a[i]
        k = i;
    }
}
console.log(bosh);
console.log(k);
*/

// 3.  Massive 2-eng katta qiymatini aniqlash,
//  [2, 3, 1, 5]   =>  3
/*

let a = [2,3,1,6,5];
let bosh = a[0];
let min = -Infinity;


for(let i=1; i<a.length; i++){ 
// eng katta qiymat   
    if(bosh < a[i]) {
        bosh = a[i];  
    }
}

for(let i=0; i<a.length; i++) {
    // eng katta 2-qiymat
    if(a[i] > )
}
console.log(bosh);
*/
//--------------------------------------------------------------------shu yerda hatto bor^^^^^^^^^^^^^

// //4.  Massive qiymatlari yig'indisini aniqlash,
//  [2, 1, 4, 3]   =>   2+1+4+3 = 10
/*
let a = [1,2,3,4,5,6,7,8,9];
let s = 0; 

for(let i=0; i<a.length; i++) {
    s += a[i];
}
console.log(s)
*/

// 5.  Massive toq sonlardan iborat qiymatlari nechta,
//  [2, 6, 4, 3]    => 1 ta toq sondan iborat qiymat mavjud
/*
let a = [1,2,3,4,5,6,7,9];
let k=0;

for (let i=0; i<a.length; i++) {
    if(a[i]%2===1){
        k++;
    } 
}
console.log(a);
console.log(k);
*/

// 6.  Massive tub sonlardan iborat qiymatlari nechta,(tub son: 1 ga va o'ziga bo'linadi)
//  [2, 1, 4, 3] => 2 ta tub sondan iborat qiymatlar mavjud
/*
let a = [1,2,3,4,5,6,7,9];
let k = 0;

for (let i=0; i<a.length; i++) {
    if(a[i]/2===1){
        k++;
    } 
}

console.log(a);
console.log(k);
*/
//--------------------------------------------------------------------shu yerda hatto bor^^^^^^^^^^^^^

// 7.  Massive teskari tartibda chiqarish,
//  [2, 1, 4, 3]    => [3, 4, 1, 2]
/*
let son = [1,2,3,4,5,6]

for(let i=0; i<son.length; i++) {
    for(let j=0; j<i; j++) {
        let s = son[i];
        son[i] = son[j];
        son[j] = s;
    }
}
console.log(son)
*/

// 8.  Massive qiymatlarini yagona qiymatliga almashtirish,
//  [2, 1, 1, 4, 2, 3]   => [2, 1, 4, 3]

// 9.  Massive ichida "a" soni bor yoki yo'qligini aniqlash (true/false),
//  [2, 1, 4, 3]  a=5   => false;         [2, 1, 4, 3]  a=4   => true;
/*
let a ='sooaom';
let s = false;
let k = 1;

for(let i=0; i<a.length; i++) {
    let harf = a[i];
    if(harf == 'a') {
        s = true;
        break;
    }
    k++;
}
console.log(s);
console.log(k);
*/

// 10. Massive saralash algoritmi (sorting algorithm)
//  [2, 1, 4, 3]  => [1, 2, 3, 4]

/*
let a = [2, 1, 4, 3, 5, 6, 7, 8,];

for(let i=0; i<a.length-1; i++){
    for(let j=i+1; j<a.length; j++){
        if (a[i] > a[j]) {
            let s = a[i];
            a[i] = a[j];
            a[j] = s;
        }
    }
}

console.log(a);
*/

