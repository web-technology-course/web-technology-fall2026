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

Your answer:
The connection string contains the database username and password, so keeping it in `.env` keeps the secret out of the code that is pushed to GitHub. The `.gitignore` file ignores `.env` so Git never commits it. If it was ever pushed to GitHub, I must change the database password at once, because anyone can read the old string in the repository history.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:
Without `await`, `Book.find()` returned a Mongoose Query object, which is a promise, instead of the array of books. When the route passed that object to `res.json(books)`, the client got a JSON error or the query object instead of the list. Adding `await` waits for the database to return the actual array of books.
