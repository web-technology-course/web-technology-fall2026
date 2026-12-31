# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number):201
- W2 For `GET /books/7`, what is `req.params.id` (number / text):text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE):PUT
- W4 A client sends a book with no title. Which status code does your API send (number):400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer:req.params.id comes from the URL as a string, while each stored book's id is a number, so strict equality (===) never matched and always triggered the 404 branch. I fixed it by converting req.params.id with Number(req.params.id) before comparing it to book.id.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:Browser form checks can be bypassed by tools like curl, scripts, or direct API clients, and they cannot protect against malformed or malicious payloads. Checking inside validateBook on the server guarantees invalid, empty, or oversized book data is rejected before touching the array.
