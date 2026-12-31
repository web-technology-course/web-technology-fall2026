# Lab 12 — Part D answers

## One-word answers

- W1 What does `Book.findById` give back when no book has that id (null / undefined / false): null
- W2 In MongoDB, one record that looks like a JavaScript object is called a (document / collection / field): document
- W3 A function that uses `await` must be marked with which word (async / await / try): async
- W4 The model is named "Book". In which collection does Mongoose store it (Book / books / book): books

## Explain it

## Q1. Why does the connection string live in `.env` and not in `app.js`? What must you do if it was ever pushed to GitHub?

Your answer:

- The .env file keeps the database connection string and password separate from application code.
- If the connection string is pushed to GitHub, immediately change the database password and remove the exposed secret.


## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:

- Without await, Book.find() returns a Promise, not the actual list of books.
- The client receives the Promise-related result instead of the expected book list.
