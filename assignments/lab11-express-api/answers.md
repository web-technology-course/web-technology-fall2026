
# Lab 11 — Part D answers

## One-word answers

- W1 Which status code means "it worked and made something new" (number): 201
- W2 For `GET /books/7`, what is `req.params.id` (number / text): text
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE): PUT
- W4 A client sends a book with no title. Which status code does your API send (number): 400

## Explain it

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer:

The problem was that `req.params.id` is received as text, but the book IDs in the array are numbers. The comparison was not matching these different types. I fixed it by using `Number(req.params.id)` to convert the ID into a number before searching for the book.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:

A user can send a request without using the web page form, so browser validation is not enough. Server-side validation protects the data and makes sure that every book has a valid title and author before it is saved.
