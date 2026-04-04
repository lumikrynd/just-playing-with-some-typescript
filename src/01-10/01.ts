export function sum(lowerThan: number) {
	return multiplesOf3Or5(lowerThan).reduce((a,b) => a + b, 0);
}

export function* multiplesOf3Or5(end: number) {
	for (let i = 1; i < end; i++) {
		if (i % 3 == 0 || i % 5 == 0)
			yield i;
	}
}
