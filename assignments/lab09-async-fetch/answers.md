# Lab 9 — Part D answers

## One-word answers

- W1 Which letter is printed LAST (A / B / C): B
- W2 How many `await`s does it take to get an object from `fetch` (a number): 2
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch): catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs): cjs

## Explain it

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:

A Promise is like an order at a restaurant because the result is not ready immediately. The `await` keyword waits for the result before continuing inside the async function. In this code, "C" is printed before "B" because the main function pauses at `await`, so the next outside statement runs first.

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:

Without `await`, the function did not wait for the fetch request to finish before using the response. It could return a Promise instead of the actual special name. The first `await` waits for the server response, and the second `await` waits for the JSON data to be read.
