# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes: 72
- W2 `let a = 10; a = a % 4;` What is `a` now: 2
- W3 Is `false` a string, a number or a boolean (string / number / boolean): boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 31

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer: `console.log` only shows the value on the screen for us to see, but it does not send the value back to the code that called the function. `return` actually gives the value back, so the test or another part of the code can use it. That is why `withTax(200)` looked correct in the Console but the test got `undefined`, because nothing was returned.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer: `const` means the variable can never be changed after it is created, so when we tried to do `total = total + points` it crashed because we were trying to change a `const` value. `let` fixes it because `let` allows the variable to be updated, so `total` can hold the new sum. In the same way, `cupsSold` is a `let` because the number of cups sold will keep increasing, while `shopName` is a `const` because the name of the shop will never change.