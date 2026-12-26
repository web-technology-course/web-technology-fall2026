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

Your answer: In the starter code, `b.id` is a number (like `1`), while `req.params.id` from the URL is always a string (like `"1"`), so strict equality `===` always returned `false`. I fixed it by converting `req.params.id` to a number using `Number(req.params.id)` before comparing it with `b.id`.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: Browser-side validation can easily be bypassed using tools like `curl`, `client.js`, or by disabling JavaScript in the browser. Checking the data again in `validateBook` on the server ensures that invalid or empty books are never stored in the API regardless of who sends the request.