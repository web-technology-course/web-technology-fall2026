# Lab 9 — Part D answers

## One-word answers

Write ONE word, letter or number after each colon. Don't change anything else on the line.

W1 is about this code. `orderFood` is the pretend kitchen from R17: it gives back a Promise.

```javascript
async function main() {
  console.log("A");
  const food = await orderFood("Tea");
  console.log("B");
}
main();
console.log("C");
```

- W1 Which letter is printed LAST (A / B / C): b
- W2 How many `await`s does it take to get an object from `fetch` (a number): 2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch): catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs): cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer: A Promise is like a receipt the kitchen gives you straight away while the food is still being cooked, so you can keep doing other work until it is ready. The `await` keyword makes the function pause at that line and wait for the Promise to finish before moving on. In the W1 code, `main()` reaches the `await orderFood("Tea")` line and pauses there, so the line after the call prints C first and B is printed last when the food arrives.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer: Before the fix, `loadSpecial` did not wait for `fetch`, so `response` was only a Promise and it had no `json` method, which made the call crash. Getting data needs two waits because the first `await fetch(url)` only waits for the response to arrive, and then the second `await response.json()` waits for the body to be read and turned into an object.
