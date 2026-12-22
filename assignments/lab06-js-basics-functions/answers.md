# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes:
- W2 `let a = 10; a = a % 4;` What is `a` now:
- W3 Is `false` a string, a number or a boolean (string / number / boolean):
- W4 `function f(x) { x * 2; }` What does `f(4)` give back:
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`:

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer:The console.log() function only displays a value in the browser Console. It does not send that value back to the function caller. The return statement gives the calculated value back to the caller so that it can be used or tested. Therefore, replacing console.log() with return fixed the problem.


## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:The addPoints function crashed because const does not allow a variable to be reassigned after it has been declared. Using let fixes the problem because it allows the value of total to be updated. Similarly, cupsSold is declared with let because the number of cups sold can change, while shopName is declared with const because the shop name does not need to change.
