# Lab 12 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 What does `Book.findById` give back when no book has that id (null / undefined / false):null
- W2 In MongoDB, one record that looks like a JavaScript object is called a (document / collection / field):document
- W3 A function that uses `await` must be marked with which word (async / await / try):async
- W4 The model is named "Book". In which collection does Mongoose store it (Book / books / book):books

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the connection string live in `.env` and not in `app.js`? What must you do if it was ever pushed to GitHub?

Your answer:.env separates database credentials from the source code and keeps sensitive information private. If credentials are ever exposed on GitHub, it is very important to change or rotate them immediately to protect the database.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:Book.find() returns a Promise when we use it without await, instead of returning the actual list of books. As a result, the client receives a Promise rather than the book records from the MongoDB database.

