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
- W2 How many `await`s does it take to get an object from `fetch` (a number):2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch):catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs):cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer: 1. A Promise is an object that represents a result that will be available in the future.
2.In the restaurant example, the kitchen promises to prepare and deliver the food.
3.await waits for the food to be ready.
4. C prints before B because await pauses the main() function, but the rest of the program continues running.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer: 1. Without await, fetch() returns a Promise instead of the actual response.
2. As a result, response.json() cannot work correctly because the response has not arrived yet.
3.The first await waits for the server's response.
4.The second await waits for the response body to be converted into JSON data.
