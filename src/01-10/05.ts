import { primeFactor } from "./03";


export function smallest_evenly_div(upTo: number): number {
	let resultingFactors = iterate(2, upTo)
		.map(getPrimFactors)
		.reduce(combine, new Map());

	return multiplyFactors(resultingFactors);
}

function multiplyFactors(factors: Map<number, number>): number {
	let result = 1;
	for (let [factor, count] of factors) {
		for (let i = 0; i < count; i++) {
			result *= factor;
		}
	}
	return result;
}

function combine(a: Map<number, number>, b: Map<number, number>): Map<number, number> {
	let result = new Map<number, number>();

	let keys = new Set([...a.keys(), ...b.keys()]);
	for (let key of keys) {
		let value = Math.max(a.get(key) ?? 0, b.get(key) ?? 0);
		result.set(key, value);
	}

	return result;
}

function getPrimFactors(n: number) {
	let result = new Map<number, number>();

	let factors = primeFactor(n);
	for (let fac of factors) {
		let current = result.get(fac) ?? 0;
		result.set(fac, current + 1);
	}

	return result;
}

function* iterate(from: number, upTo: number) {
	for (let i = from; i <= upTo; i++)
		yield i;
}
