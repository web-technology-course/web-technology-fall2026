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
- W6 Let `n` be the number of characters in YOUR GitHub username (the one on line 1 of `script.js`). `let total = 0; for (let i = 0; i < n; i++) { total = total + 3; }` What is `total` at the end:48

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Before you fixed it, `averageOf` had `i <= numbers.length`. On the last round, which item did it try to read, and what did that do to the total?

Your answer: The loop tried to read numbers[4] on its last round because the array had four items with indexes from 0 to 3. This item was undefined because index 4 did not exist. When the loop added undefined to the total, the result became NaN instead of a valid sum. The correct condition is i < numbers.length.

## Q2. `makeStudent` gives back an object, and `namesOf` gives back an array. When do you use an object, and when an array? Use this lab as your example.

Your answer: We use an object when we want to store related information about one item using keys and values. In this lab, makeStudent returns an object containing a student's name and age. We use an array when we want to store multiple items in an ordered list. In this lab, namesOf returns an array containing the names of all students.
