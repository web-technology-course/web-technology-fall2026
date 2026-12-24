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

Your answer:The problem was that req.params.id was a string, but the book ID in the array was a number. Both values were not equal because of the different data types. I fixed it by using Number(req.params.id) to convert the ID into a number before comparing.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:A user can send a request directly to the server without using the web page form. This means they can bypass the browser validation. Server-side validation checks the data again and prevents invalid or empty book details from being saved.
