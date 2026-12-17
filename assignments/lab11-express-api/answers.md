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

Your answer: The problem was that b.id was a number, while req.params.id was a string. JavaScript's strict equality operator (===) does not consider a number and a string equal, even if they contain the same digits. I fixed this by converting req.params.id into a number using Number(), so the comparison works correctly.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer: We must validate data on the server because users can bypass the validation performed by a webpage. They can send requests directly to the API using other tools or programs. Server-side validation ensures that only valid data is accepted and stored in the application.
