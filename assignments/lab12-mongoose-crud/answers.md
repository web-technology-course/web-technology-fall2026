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

Your answer: The connection string contains my database password, and app.js is pushed to GitHub where other people can see it. The .env file is kept out of Git by .gitignore, so the password stays only on my computer. If it was ever pushed, deleting it is not enough, I must change the database password at once and then remove the file.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer: Without await, books held a promise for work that was not finished yet, not the actual list of books from the database. When Express tried to send that as JSON, the client got an error answer instead of the list. Adding await makes the code wait until MongoDB answers, so books holds the real list.
