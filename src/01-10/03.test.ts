import { primeFactor } from "./03";

test("primeFactor 2", () => {
	let factors = primeFactor(2);
	expect(factors.next().value).toBe(2);
	expect(factors.next().done).toBe(true);
})

test("primeFactor 3", () => {
	let factors = primeFactor(3);
	expect(factors.next().value).toBe(3);
	expect(factors.next().done).toBe(true);
})

test("primeFactor 6", () => {
	let factors = primeFactor(6);
	expect(factors.next().value).toBe(2);
	expect(factors.next().value).toBe(3);
	expect(factors.next().done).toBe(true);
})
