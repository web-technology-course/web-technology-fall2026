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

Your answer: The connection string contains the database username and password, so it is a secret that must stay out of source code and Git history. Keeping it in `.env`, which is listed in `.gitignore`, lets each computer use its own database settings without committing them. If it was ever pushed to GitHub, I must change that database password immediately because anyone who saw the commit could use it, and then remove the secret from the repository.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer: Without `await`, `Book.find()` returns a Mongoose Query object immediately instead of waiting for MongoDB to send the documents. The variable `books` therefore held that pending query object, not an array of books. When Express tried to send it as JSON, the request failed and the client received a 500 error with the generic "Something went wrong" message.
