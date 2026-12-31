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
- W3 The kitchen sends text that is not JSON, so `response.json()` fails. Which block runs next (try / catch): catch
- W4 Which file ending tells Node that a file is CommonJS (cjs / mjs):cjs

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Use the restaurant story to explain what a Promise is and what `await` does. In the W1 code, why is "C" printed before "B"?

Your answer:

A promise is similar to what you get when you order something from a restaurant (i.e., the food isn’t ready but you will get either your food or an indication that the order didn’t work). The await means that the customer waits on this order before proceeding whereas the rest of the restaurant continues to work. Therefore, "C" gets printed before "B" as the await only stops the main (hence all the code after main() gets executed whilst the food is getting made).

## Q2. Before your fix, `loadSpecial` had no `await`. What went wrong, and why? Why does getting data with `fetch` take two waits?

Your answer:
Without the await the response is a promise not the actual response therefore when calling response.json() a TypeError is thrown as a promise does not have a json method. The fetch needs 2 awaits one to get the responses status and headers and the other to wait for the body to come back and be turned into javascript objects from JSON.