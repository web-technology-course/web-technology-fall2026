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

Your answer:
When you order a tea from a restaurant it does not give it to you quickly,first it receives the order.A Promise represents a result that will be available in the future.But await means waiting till the upcoming async function First it will print A then function will temporarily stop at await and then print C and after completing the promise B will be print. 

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:
Without await, fetch() returns a Promise instead of the actual response.The first await waits for the server response.The second await waits for JSON conversion to finish.
