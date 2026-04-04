export function largestPrimeFactor(v: number) {
	return primeFactor(v).reduce((_p, c) => c);
}

export function* primeFactor(v: number) {
	let a = 2;

	while (a * a <= v) {
		if (v % a == 0) {
			v = v / a;
			yield a;
		}
		else {
			a = a + 1;
		}
	}

	yield v;
}
