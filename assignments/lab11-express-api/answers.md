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

Your answer: The book id in the array is a number, but req.params.id from the URL is always text, so 1 === "1" was false and no book was ever found. I fixed it by converting the text to a number with Number(req.params.id) before comparing, so the ids match correctly.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: Anyone can skip the web page and send a request directly to the API, for example with client.js, so the form check can be bypassed. The server is the last guard, so validateBook must check again to stop bad data from being saved.
