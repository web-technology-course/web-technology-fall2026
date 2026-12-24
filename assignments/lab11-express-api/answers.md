# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number): 201
- W2 For `GET /books/7`, what is `req.params.id` (number / text): text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE): put
- W4 A client sends a book with no title. Which status code does your API send (number): 400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer: The id in `req.params.id` is always text, but each book's `id` in the array is a number, so the strict `===` check was comparing text with a number and could never match. I fixed it by converting the parameter with `Number(req.params.id)` before using `find` to look for the book. Now the missing id still gives 404, but an existing book is found and sent back.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: The browser check only helps a normal user and is easy to skip by turning off JavaScript or sending a request directly with a tool like `curl`, so the server cannot trust the client. `validateBook` checks the data again on the server, where every request must pass, so an empty title or bad author is never saved. This also keeps the API correct for every client, not just our own page.
