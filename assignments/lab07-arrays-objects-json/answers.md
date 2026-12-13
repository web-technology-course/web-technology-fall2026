# Lab 7 — Part D answers

## Short answers

Write ONE word or number after each colon. Don't change anything else on the line.

Use this array for W1–W3: `const a = [4, 8, 15, 16];`

- W1 What is `a[2]`:15
- W2 What is the index of the LAST item in `a`:3
- W3 After `a.push(23);` what is `a.length`:5

Use this object for W4: `const team = { city: "Quetta", wins: 7 };`

- W4 Which of these is a KEY in `team` (Quetta / wins / 7):wins
- W5 `JSON.stringify(team)` turns the object into (text / number / array):text
- W6 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). `let total = 0; for (let i = 0; i < n; i++) { total = total + 3; }` What is `total` at the end:63

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `averageOf` had `i <= numbers.length`. On the last round, which item did it try to read, and what did that do to the total?

Your answer:On the last round when i was equal to numbers.length, the loop tried to read one position past the end of the array (an index that does not exist), which gave back undefined. Adding undefined to a number turned total into NaN, so dividing it at the end also returned NaN.

## Q2. `makeStudent` gives back an object, and `namesOf` gives back an array. When do you use an object, and when an array? Use this lab as your example.

Your answer:You use an object when you want to store different labeled properties that describe one single thing, like makeStudent grouping a student's name and age under named keys. You use an array when you need an ordered list of multiple items, like namesOf returning a list of all student names or marks holding several scores in order.
