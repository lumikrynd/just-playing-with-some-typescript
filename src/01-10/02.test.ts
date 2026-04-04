import { fibonacci } from "./02";

test("Fibonacci	sequence", () => {
	let fib = fibonacci(10);
	expect(fib.next().value).toBe(1);
	expect(fib.next().value).toBe(2);
	expect(fib.next().value).toBe(3);
	expect(fib.next().value).toBe(5);
	expect(fib.next().value).toBe(8);
	expect(fib.next().done).toBe(true);
})
