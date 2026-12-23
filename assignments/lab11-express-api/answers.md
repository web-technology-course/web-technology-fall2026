# Lab 11 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which status code means "it worked and made something new" (number):
- W2 For `GET /books/7`, what is `req.params.id` (number / text):
- W3 Which verb updates a book that already exists (GET / POST / PUT / DELETE):
- W4 A client sends a book with no title. Which status code does your API send (number):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. The given `GET /books/:id` route always answered 404, even for a book that exists. What was wrong, and how did you fix it?

Your answer:The problem was that the route was not correctly finding the book using its ID. I fixed it by using req.params.id to get the requested book ID and searching for the matching book in the books array. If the book exists, the API returns it; otherwise, it sends a 404 status code.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:Client-side validation can be bypassed, so it is not enough to protect the API. Server-side validation using validateBook ensures that every request contains valid data, even if someone sends a request without using the web form. This helps maintain data accuracy and prevents invalid books from being saved.
Is this conversation helpful so far?
