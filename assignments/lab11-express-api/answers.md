# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number): 201
- W2 For `GET /books/7`, what is `req.params.id` (number / text): text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE): Put
- W4 A client sends a book with no title. Which status code does your API send (number): 400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer: req.params.id was a string, while the book's id was a number. The === operator did not match them because their types were different. I used the Number() function to convert the string into a number before comparing them.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: No, a server can receive requests from programs other than a web page. We also used `client.js` to send requests, and it did not have a form. If someone sends a direct request without using a form, the server can still receive it. If we do not use `validateBook`, a book without a title could also be saved in the `books` array.
