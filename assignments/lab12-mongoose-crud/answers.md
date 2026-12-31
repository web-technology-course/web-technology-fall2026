# Lab 12 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 What does `Book.findById` give back when no book has that id (null / undefined / false): null
- W2 In MongoDB, one record that looks like a JavaScript object is called a (document / collection / field): document
- W3 A function that uses `await` must be marked with which word (async / await / try):async
- W4 The model is named "Book". In which collection does Mongoose store it (Book / books / book): books

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the connection string live in `.env` and not in `app.js`? What must you do if it was ever pushed to GitHub?

Your answer:

Since the connection string has the db username and password it goes into .env which is in the .gitignore file and therefore not on github. If it ever got pushed then I would need to change the db password and put the new string into the .env file as deleting the file from a commit does not actually delete it from git history.

## Q2. The given `GET /books` route had no `await` before `Book.find()`. What did the variable `books` hold instead of the list, and what did the client get?

Your answer:

Books had a mongoose query object which describes the search but is not the result of the search. res.json could not turn this into json due to the circular reference, so an error was thrown and the catch block returned a 500 to the client with a message of 'Something went wrong'.
