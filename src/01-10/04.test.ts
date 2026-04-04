import { isPalindrome } from "./04";

test("isPalindrome true", () => {
	expect(isPalindrome(121)).toBe(true);
	expect(isPalindrome(1221)).toBe(true);
})

test("isPalindrome false", () => {
	expect(isPalindrome(123)).toBe(false);
	expect(isPalindrome(1231)).toBe(false);
})
