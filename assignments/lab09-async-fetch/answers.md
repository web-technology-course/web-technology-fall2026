
# Lab 9 — Part D answers

## One-word answers

- W1 Which letter is printed LAST (A / B / C): B
- W2 How many `await`s does it take to get an object from `fetch` (a number): 2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch): catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs): cjs

## Explain it

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:

A Promise is like a restaurant order receipt. It means the food or result will be available later. The `await` keyword waits for that result before continuing the next line inside the async function. In this example, "C" prints before "B" because the program does not stop while waiting for the Promise.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:

Without `await`, `fetch()` returns a Promise instead of the actual response, so calling `response.json()` directly does not work. We need the first `await` to get the response from the server. The second `await` waits for the JSON data to be converted into a JavaScript object.
