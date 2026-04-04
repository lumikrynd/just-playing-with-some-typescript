export function fibonacci_sum(lowerThan: number) : number {
	return evenFibo(lowerThan).reduce((a,b) => a + b, 0);
}

export function* evenFibo(end: number) {
	let sequence = fibonacci(end);
	for (let v of sequence) {
		if (v % 2 == 0)
			yield v;
	}
}

export function* fibonacci(end: number) {
	let n1 = 0;
	let n2 = 1;
	while (n1 + n2 < end) {
		let res = n1 + n2;
		n1 = n2;
		n2 = res;
		yield res;
	}
}
