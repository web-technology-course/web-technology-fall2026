
# Lab 7 — Part D answers

## Short answers

- W1 What is `a[2]`: 15
- W2 What is the index of the LAST item in `a`: 3
- W3 After `a.push(23);` what is `a.length`: 5
- W4 Which of these is a KEY in `team` (Quetta / wins / 7): wins
- W5 `JSON.stringify(team)` turns the object into (text / number / array): text
- W6 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). `let total = 0; for (let i = 0; i < n; i++) { total = total + 3; }` What is `total` at the end: 24

## Explain it

## Q1. Before you fixed it, `averageOf` had `i <= numbers.length`. On the last round, which item did it try to read, and what did that do to the total?

Your answer:

On the last round, the loop tried to read `numbers[numbers.length]`, which is outside the array. This returned undefined, and adding undefined changed the total to NaN. The correct condition is `i < numbers.length` because the last valid index is one less than the array length.

## Q2. `makeStudent` gives back an object, and `namesOf` gives back an array. When do you use an object, and when an array? Use this lab as your example.

Your answer:

An object is useful when we want to store related information about one item using keys and values. In this lab, makeStudent creates an object with a student's name and age. An array is useful when we want to store a list of multiple values. In namesOf, we use an array to store the names of all students in the same order.
