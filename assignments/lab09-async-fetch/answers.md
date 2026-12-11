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

Your answer: A Promise is like a restaurant order receipt that represents food that will be prepared and delivered later. The await keyword waits for the Promise to finish and provide its result. In this code, "A" prints first, and then the function pauses at await. The program continues outside the function and prints "C". When the food is ready, "B" prints last.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer: Before the fix, loadSpecial did not use await, so fetch() returned a Promise instead of the actual response. The program tried to call .json() on that Promise, which caused an error. Fetching data requires two waits because the first await waits for the server response, while the second waits for response.json() to convert the response into usable JavaScript data.
