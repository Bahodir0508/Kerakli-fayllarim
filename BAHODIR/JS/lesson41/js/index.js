
const h1Tag = document.querySelector('h1');

const h1TagClassName = h1Tag.ClassName
const h1TagClassList = h1Tag.ClassList

// console.log(h1TagClassName);
// console.log(h1TagClassList);

/*
// class qo'sish 1-usul
h1Tag.className += " red-text";

// class qo'sish 2-usul
h1Tag.classList.add('qwer', 'ttx');
*/

// classni o'chirish
h1Tag.classList.remove('mt-5');

h1Tag.classList.add('red-text');

// Elementlarga style berish
h1Tag.style.zIndex = 1;
h1Tag.style.textAlign = 'center';
h1Tag.style.borderRadius = '12px';
h1Tag.style.display = 'block';

// Elementlarga orqa fon berish
h1Tag.style.backgroundColor = 'yellow';
h1Tag.style.backgroundColor = '#f4ca16';
h1Tag.style.backgroundColor = 'rgb(120, 200, 100)';