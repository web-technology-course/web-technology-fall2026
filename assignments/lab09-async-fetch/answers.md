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

- W1 Which letter is printed LAST (A / B / C): B
- W2 How many `await`s does it take to get an object from `fetch` (a number): 2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch): catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs): cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer: A Promise is like a restaurant receipt. It means your order is noted, but the food is not ready yet.
await means we wait for that food to be ready before moving ahead. In W1, only main() stops at await, the rest of the program keeps running, so C prints first, and when the food arrives, B prints last.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer: Without await, fetch() only gave back a Promise, not a real response. So response.json() failed because a Promise has no .json() method.
fetch needs two waits because first wait is for the response to arrive, and second wait is for its body to be read and turned into a JavaScript object.
