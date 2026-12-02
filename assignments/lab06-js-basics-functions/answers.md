# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes:72
- W2 `let a = 10; a = a % 4;` What is `a` now:2
- W3 Is `false` a string, a number or a boolean (string / number / boolean):boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back:undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`:35

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer:console.log() is used to display a value in the Console, while return is used to send the value back to the code that called the function.The original withTax() printed 220 but had no return statement, so the function gave back undefined.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:The addPoints function crashed because const does not allow a variable's value to be changed after it has been declared. We used let instead because it allows us to update the value of total.cupsSold can increase when more cups are sold, so let is suitable.shopName is not expected to change, so const is suitable.
