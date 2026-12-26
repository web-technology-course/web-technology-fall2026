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

Your answer: The connection string contains your database password, so it lives in `.env` (which `.gitignore` excludes from Git) instead of `app.js` to keep secrets out of GitHub. If a connection string is ever pushed to GitHub, deleting the file is not enough because it remains in Git history, so you must immediately change the database password and then remove the file.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer: Without `await`, `Book.find()` returned a Mongoose Query object (a pending Promise-like query) instead of the actual array of books from MongoDB. When `res.json(books)` tried to convert that Query object into JSON, it threw an error and the catch block sent the client a 500 response with `{"error":"Something went wrong"}`.