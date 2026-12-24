# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes: 72
- W2 `let a = 10; a = a % 4;` What is `a` now: 2
- W3 Is `false` a string, a number or a boolean (string / number / boolean): boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 27

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer: `console.log` only shows the value on the screen for us to read, but it does not send the value back to the caller. The `return` keyword sends the value out of the function so that the test or another function can actually use it. Since the original code used only `console.log`, the test got undefined.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer: A `const` variable cannot be reassigned to a new value, so addPoints crashed when it tried to update the total. Using `let` fixes this because it allows the variable to be changed later. `cupsSold` is a `let` because the number of cups sold changes every day, while `shopName` is a `const` because the shop name will never change.
