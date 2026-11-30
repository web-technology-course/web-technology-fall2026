# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes:72
- W2 `let a = 10; a = a % 4;` What is `a` now:2
- W3 Is `false` a string, a number or a boolean (string / number / boolean): boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 31

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer: The function was using console.log() instead of return. console.log() only displays the result (220) in the Console, but it does not return the value from the function. Return sends the value back to the place where the function was called. Since the function did not use return, it gave back undefined.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer: The addPoints function crashed because const variables cannot be reassigned. Let fixes this problem because it allows the variable's value to change. In B1, cupsSold is let because its value can change, while shopName and isOpen are const because their values remain fixed.
