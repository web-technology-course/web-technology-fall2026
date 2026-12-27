# Lab 12 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 What does `Book.findById` give back when no book has that id (null / undefined / false): null
- W2 In MongoDB, one record that looks like a JavaScript object is called a (document / collection / field): document
- W3 A function that uses `await` must be marked with which word (async / await / try): async
- W4 The model is named "Book". In which collection does Mongoose store it (Book / books / book): books

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the connection string live in `.env` and not in `app.js`? What must you do if it was ever pushed to GitHub?

Your answer:
The connection string contains the database password, so anyone who reads it can connect to my database and read or delete the data. It lives in .env because .gitignore keeps that file out of Git, while app.js is pushed to GitHub for everyone to see. If it was ever pushed, deleting the file is not enough because it stays in the old commits, so I must change the database password at once and then remove it from the code.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:
Without await, the code did not wait for MongoDB to answer, so books held a pending Promise, the Mongoose query that was still running, instead of the list of books. The route then tried to send that unfinished thing as the answer, so the client got a 500 error, "Something went wrong", instead of the list. Adding await makes the code wait until the real list comes back from the database.