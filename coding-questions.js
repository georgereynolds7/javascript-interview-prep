// 1. Reverse a string
const reverse = (s) => [...s].reverse().join("");

// 2. Check palindrome
const isPalindrome = (s) => s === reverse(s);

// 3. Flatten array
const flatten = (arr) => arr.flat(Infinity);
