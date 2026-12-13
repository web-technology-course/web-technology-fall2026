
# Lab 6 — Part D answers

## Short answers

- W1 What does `"7" + 2` give? Write it without quotes: 72
- W2 `let a = 10; a = a % 4;` What is `a` now: 2
- W3 Is `false` a string, a number or a boolean (string / number / boolean): boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back: undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`: 17

## Explain it

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer:

Before fixing the function, console.log displayed 220 in the Console, but the function did not return any value. The return statement gives a value back to the function caller, while console.log only displays a value on the screen.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:

The addPoints function crashed because const variables cannot be reassigned after declaration. The let keyword allows a variable's value to change, so it works for total and cupsSold, while shopName is const because its value should remain fixed.
