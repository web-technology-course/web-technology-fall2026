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

Your answer:The connection string contains the database username and password, so it is kept in .env, which is listed in .gitignore and is not uploaded to GitHub. If it was ever pushed, I must change the database password immediately, because deleting the file does not remove it from Git history.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:Without await, the variable books held a Mongoose Query object instead of the list of books. Express could not convert it to JSON, so the error went to catch and the client got status 500 with {"error":"Something went wrong"}.
