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

- W1 Which letter is printed LAST (A / B / C):B
- W2 How many `await`s does it take to get an object from `fetch` (a number): 2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch):catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs):cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:A Promise is like a receipt in a restaurant. You order food and you get a receipt at once, but the food itself will come later. Await means you wait at your table for your own food, but other people can still get their work done.
In the W1 code, when we hit await, the main function stops and waits for the food, but the rest of the program does not stop. So C is printed right away, and B is printed only later when the food Promise is finished.


## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:Before the fix, fetch gave back only a Promise, not the real response. So when we tried response.json(), it failed because a Promise has no json method, and the code crashed with response.json is not a function.
Getting data takes two waits because the first await waits for the kitchen to answer, and the second await waits for the full body to arrive and be changed into a JavaScript object.
