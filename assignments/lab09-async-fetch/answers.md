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
A Promise is like a receipt you get after ordering food: it is not the food yet, but a promise that the food will arrive later. `await` makes the function wait at that line until the food is ready, while the rest of the program keeps running. That is why "C" is printed before "B": `main` pauses at the `await`, so the code after `main()` runs first.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:
Without `await`, `fetch(url)` gave back a Promise and not the real response, so calling `response.json()` on it crashed because a Promise has no such function. Getting data with `fetch` needs two waits: the first one waits for the response to arrive, and the second one waits for `response.json()` to read the body and turn it into an object.