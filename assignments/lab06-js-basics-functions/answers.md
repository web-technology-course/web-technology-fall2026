# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes: 72
- W2 `let a = 10; a = a % 4;` What is `a` now: 2
- W3 Is `false` a string, a number or a boolean (string / number / boolean): boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 13

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer: withTax(200) printed 220 because console.log only shows a value on the screen, it does not give it back to the code that called the function. The test was checking what the function returns, and since there is no return line, javascript automatically returned undefined. That is why adding return fixed it, because return actually sends the value back so it can be used and tested. 

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer: addPoints crashed with const because const can never be changed once it is created, and the code was trying to change the total to a new value. changing it to let fixed because let is made for values that can be updated. This is the same reason in cupsSold is a let, because the number of cups sold will keep increasing. while ShopName is a const because the name of the shop stays the same.
