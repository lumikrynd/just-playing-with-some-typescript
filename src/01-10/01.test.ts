import { sum, multiplesOf3Or5 } from "./01";

test("Low_number_no_result", () => {
	let k = multiplesOf3Or5(3).toArray();
	expect(k.length).toBe(0);
})

test("4 gives 3", () => {
	let k = multiplesOf3Or5(4).toArray();
	expect(k.length).toBe(1);
})

test("sum to 10", () => {
	expect(sum(10)).toBe(23);
})
