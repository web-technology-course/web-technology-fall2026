# Lab 6 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 What does `"7" + 2` give? Write it without quotes:72
- W2 `let a = 10; a = a % 4;` What is `a` now:2
- W3 Is `false` a string, a number or a boolean (string / number / boolean):boolean
- W4 `function f(x) { x * 2; }` What does `f(4)` give back:undefined
- W5 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). What is `n * 2 + 1`:25

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `withTax(200)` printed 220 in the Console, but the test still said it gave back `undefined`. Why? What is the difference between `return` and `console.log`?

Your answer:console.log only shows a value on the screen for us to see, it does not send anything back to the code that called the function. return is what actually gives the answer back, so the caller can use it, store it, or test it. That is why withTax printed 220 but still gave back undefined, because it had no return.

## Q2. Why did `addPoints` crash with `const`, and why does `let` fix it? For your three B1 variables, why is `cupsSold` a `let` but `shopName` a `const`?

Your answer:addPoints crashed because total was used without being declared, so JavaScript did not know where to store it. Using let creates the variable properly inside the function, so it can hold the sum and return it. For B1, cupsSold is let because the number of cups will keep changing during the day, while shopName is const because the name of the shop will not change.
