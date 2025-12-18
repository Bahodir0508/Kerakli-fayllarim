//Rec------------------------------------------------------------------------1
// 5! = 1*2*3*4*5
/*
const funct = N => {
	if(N > 1) {
		return funct(N-1)*N;
	}
	else {
		return 1;
	}
}

console.log(funct(5));
*/

//Rec------------------------------------------------------------------------3

// X = 4, N = 3 => X^3 = 64;
// X^N = X*X^N-1,  X^N-1 = X*X^N-2

/*
const PowerN = (X, N) => {
	if(N === 0) {
		return 1;
	}
	else {
		return X*PowerN(X, N-1)
	}
}

console.log(PowerN(4, 3));*/

//Rec--------------------------------------------------------------------------5
// F6 = F5 + F4;
// F5 = F4 + F3;
// F4 = F3 + F2;

// 1 1 2 3 5 8 13 21 34 55 .....

/*
const fib = (N, k, arr) => {
	if(!k) k = 0;
	if(!arr) arr = [0, 1];

	let t = arr[0] + arr[1];
	arr[0] = arr[1];
	arr[1] = t;
	k++;

	if(k+1 < N) {
		return fib(N, k, arr);
	}
	else {
		return arr[1];
	}
}

console.log(fib(60));*/

//Rec--------------------------------------------------------------------------8

// 3-ildiz ostida 8 = 2; 2*2*2=8
// 4-ildiz ostida 256 = 4
/*
const RootK = (X, K, N) => {
	if(N === 0) {
		return 1 - (1 - X/(1**(K-1)))/K;
	}
	else {
		const Yn = RootK(X, K, N-1);

		return Yn - (Yn - X/(Yn**(K-1)))/K;
	}
}

console.log(RootK(256, 4, 16));*/

//Rec--------------------------------------------------------------------------9
/*
const EKUB = (A, B) => {
	if(A === B) return A;

	if(A < B) {
		A += B;
		B = A - B;
		A -= B;
	}

	return EKUB(A - B, B);

}

console.log(EKUB(16, 20));*/

//Rec--------------------------------------------------------------------------9



// 2 ta sonni kattasini aniqlovchi  algaritm 
/*
const max = (a, b) => {
	if(a > b) return a;
	return b;
}*/

/*
const max = (a, b) => a > b ? a:b;

const maxArrayValue = array => {
	let maxValue = array[0];

	for(let i=1; i<array.length; i++) {
		maxValue = max(maxValue, array[i]);
	}

	return maxValue;
}

// let result = max(80, 12);

let result = maxArrayValue([12, 8, 19, 14]);
console.log(result)*/
