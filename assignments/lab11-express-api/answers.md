# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number): 201
- W2 For `GET /books/7`, what is `req.params.id` (number / text): text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE): PUT
- W4 A client sends a book with no title. Which status code does your API send (number): 400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer: The route compared the id from the URL with the numeric id in the books array using the strict equality operator. Values in req.params are always strings, so "1" === 1 was false and the book was never found. I converted the parameter to a number with Number(req.params.id) before searching the array, and the route now returns the matching book while a missing id still gives 404.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: Validation in the browser is only for helping the user and can easily be skipped by sending requests directly to the API with a tool like curl or Postman. The server cannot trust anything that comes from the client, so it must check the title and author again before saving data. This keeps invalid or incomplete records out of the application even when the request does not come from our form.
