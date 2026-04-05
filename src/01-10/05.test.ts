import { smallest_evenly_div } from "./05";

test("smalles for some", () => {
	expect(smallest_evenly_div(4)).toBe(12);
	expect(smallest_evenly_div(5)).toBe(60);
	expect(smallest_evenly_div(6)).toBe(60);
	expect(smallest_evenly_div(10)).toBe(2520);
});

function hallo(func: (a: number, b: number, c: number) => number): number {
	return func(1, 2, 3);
}

test("just having fun", () => {
	const k = { val: 3 as number } as const;
	const a = hallo((a) => 42 + a);
});
