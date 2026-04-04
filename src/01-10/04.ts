export function findLargestPalindrome() {
	return allProductsOf3Digits()
		.filter(isPalindrome)
		.reduce((a, b) => Math.max(a, b));
}

function* allProductsOf3Digits() {
	for(let i = 100 ; i < 1000; i++) {
		for(let j = 100 ; j < 1000; j++) {
			yield i * j;
		}
	}
}

export function isPalindrome(n: number) : boolean {
	let s = n.toString();
	let end = s.length - 1;

	for (let i = 0; i <= end; i++) {
		if (s[i] != s[end - i])
			return false;
	}

	return true;
}
