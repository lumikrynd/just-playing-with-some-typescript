import { sum as q1 } from "./01";
import { fibonacci_sum as q2 } from "./02";
import { largestPrimeFactor as q3 } from "./03";
import { findLargestPalindrome as q4 } from "./04";
import { smallest_evenly_div as q5 } from "./05";

let a1 = q1(1000);
console.log(`Q1 answer: ${a1}`);

let a2 = q2(4_000_000);
console.log(`Q2 answer: ${a2}`);

let a3 = q3(600_851_475_143);
console.log(`Q3 answer: ${a3}`);

let a4 = q4();
console.log(`Q4 answer: ${a4}`);

let a5 = q5(20);
console.log(`Q5 answer: ${a5}`);
