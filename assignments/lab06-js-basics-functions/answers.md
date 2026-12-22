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

Your answer:console.log only displays a value in the Console, but it does not send the value back to the function caller. The return statement gives the calculated value back so that another part of the program or a test can use it. That is why we use return instead of only console.log.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:The addPoints function crashed because const does not allow a variable's value to be changed after it is declared. Using let fixes this problem because it allows the variable to be updated. cupsSold uses let because the number of cups sold can change, while shopName uses const because the shop name does not need to change.
