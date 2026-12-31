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

Your answer:Q1: The connection string holds database credentials, so keeping it in .env (which .gitignore excludes) prevents secrets from being exposed in source code or Pull Requests. If it is ever pushed to GitHub, deleting the file is not enough—you must rotate/change the database password immediately and remove the secret from the repo.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer: Without await, books held a pending Mongoose query/Promise object rather than the resolved array of book documents. Because of that, the route failed or did not serialize the expected list, so the client received the 500 error response ({"error":"Something went wrong"}).
