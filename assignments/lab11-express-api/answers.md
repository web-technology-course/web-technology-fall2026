# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number): 201
- W2 For `GET /books/7`, what is `req.params.id` (number / text): text 
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE):PUT
- W4 A client sends a book with no title. Which status code does your API send (number): 400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer: So, the problem was that the route was giving 404 errors even when the book existed. I fixed it by making sure the id parameter was handled properly, like converting it to a number and checking the array correctly. Now, it finds the book and returns it without any issues!

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: Client-side validation (in the web page) can be bypassed by users, so validateBook checks it again on the server to ensure data integrity and security. Think of it like double-checking at security before boarding a flight – can't rely on just the first check!

