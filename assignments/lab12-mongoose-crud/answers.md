# Lab 12 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 What does `Book.findById` give back when no book has that id (null / undefined / false):
- W2 In MongoDB, one record that looks like a JavaScript object is called a (document / collection / field):
- W3 A function that uses `await` must be marked with which word (async / await / try):
- W4 The model is named "Book". In which collection does Mongoose store it (Book / books / book):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the connection string live in `.env` and not in `app.js`? What must you do if it was ever pushed to GitHub?

Your answer:The connection string is stored in the .env file to protect sensitive database credentials from being exposed in the source code. If it is ever pushed to GitHub, I must immediately change or revoke the exposed database credentials and generate a new connection string. I should also make sure that .env is added to .gitignore so it is not committed again.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:Without await, the variable books held a Promise instead of the actual list of books from the database. As a result, the client received an empty object ({}) instead of the expected array of books. Adding await ensures that the database query completes and returns the actual list before sending the response.
