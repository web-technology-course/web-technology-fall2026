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

- W1 Which letter is printed LAST (A / B / C):
- W2 How many `await`s does it take to get an object from `fetch` (a number):
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch):
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:A Promise is like a restaurant order receipt. It means the food is being prepared and will be ready later. The await keyword waits until the order is completed and then gives us the result. In this code, "A" prints first, then "C" prints because JavaScript does not stop the whole program while waiting. When the food is ready, "B" prints last.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:Without await, fetch returns a Promise instead of the actual response. Because of this, response.json() does not work correctly. We need the first await to wait for the response from the server. The second await waits for the JSON data to be converted into a JavaScript object.
