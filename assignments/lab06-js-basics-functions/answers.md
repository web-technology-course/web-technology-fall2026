# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes:72
- W2 `let a = 10; a = a % 4;` What is `a` now:2
- W3 Is `false` a string, a number or a boolean (string / number / boolean):boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 29 

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer:

The old function just did a console.log which displays a value in the Console but does not give it back to the calling code. Functions with no returns give back undefined which is what the test got. The return sends the value back to the calling code for it to use, store or do something else with it.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:

The total was declared with const so when trying to do total = total + points a TypeError was thrown. Using let allows for the variable to be reassigned hence why this worked. The variable cupsSold is a let as the number of cups sold changes whereas shopName is a const as this should not change.
