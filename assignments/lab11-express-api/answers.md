# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number):201
- W2 For `GET /books/7`, what is `req.params.id` (number / text):text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE): put
- W4 A client sends a book with no title. Which status code does your API send (number):400

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer:
The id from the URL was text, like "1", but the id stored in the books array was a number, like 1, so they were never equal with ===. I fixed it by converting the URL id with Number(req.params.id) before comparing it.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:
Someone does not have to use the web page, they can send a request directly to the API with a tool like client.js and skip the form check. The server must check again itself, otherwise bad or empty data could be saved in the books array.

