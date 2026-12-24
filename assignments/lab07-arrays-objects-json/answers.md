# Lab 7 — Part D answers

## Short answers

Use this array for W1–W3: `const a = [4, 8, 15, 16];`

- W1 What is `a[2]`: **15**
- W2 What is the index of the LAST item in `a`: **3**
- W3 After `a.push(23);` what is `a.length`: **5**

Use this object for W4: `const team = { city: "Quetta", wins: 7 };`

- W4 Which of these is a KEY in `team` (Quetta / wins / 7): **wins**
- W5 `JSON.stringify(team)` turns the object into (text / number / array): **text**
- W6 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). `let total = 0; for (let i = 0; i < n; i++) { total = total + 3; }` What is `total` at the end: **3 × number of characters in my GitHub username**

## Explain it

## Q1. Before you fixed it, `averageOf` had `i <= numbers.length`. On the last round, which item did it try to read, and what did that do to the total?

Your answer:On the last round, the loop tried to read `numbers[numbers.length]`, which is outside the array. It returned `undefined`, and adding it to the total made the total become `NaN` (Not a Number). This happened because the last valid index of an array is one less than its length.

## Q2. `makeStudent` gives back an object, and `namesOf` gives back an array. When do you use an object, and when an array? Use this lab as your example.

Your answer:We use an object when we want to store related information about one thing using key-value pairs. In this lab, `makeStudent` returns an object containing student information, such as name and other details. We use an array when we want to store a list of multiple values. In this lab, `namesOf` returns an array containing the names of students.
