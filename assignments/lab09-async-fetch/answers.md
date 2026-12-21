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

- W1 Which letter is printed LAST (A / B / C):b
- W2 How many `await`s does it take to get an object from `fetch` (a number):2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch):catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs):cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:A Promise is like placing a food order at a restaurant and waiting for the kitchen to prepare it. The Promise represents a result that will be available later, while await tells JavaScript to wait for that result before continuing inside the async function. In this example, "A" prints first, then JavaScript starts waiting for the food, so the main program continues and prints "C". When the food is ready, "B" prints last.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:Before the fix, fetch() returned a Promise instead of the actual HTTP response because the code did not use await. As a result, calling .json() on that Promise caused an error because the Promise does not have a json() method. We need two await statements because the first waits for the HTTP response from fetch(), and the second waits for the response body to be converted into JavaScript data using response.json().
