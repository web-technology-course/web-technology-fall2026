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

answer: The MongoDB connection string is stored in the .env file because it contains
private information such as database credentials. Keeping it outside app.js
helps protect this information. If a connection string is accidentally pushed
to GitHub, I should remove it from the code, change the database password or
credentials, and update the .env file with the new connection string.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

answer: Without await, Book.find() returns a Promise instead of the actual list of books.
The database query has not finished when the response is sent. As a result,
the client receives a Promise-like object instead of the expected books list.
