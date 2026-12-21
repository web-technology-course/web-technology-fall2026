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

Your answer:The problem was that b.id was a number, but req.params.id was a string. The === operator does not compare a number and a string as equal, so find() could not find the book. I fixed it by using Number(req.params.id) in the comparison, which converted the string into a number

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:The form validation is done by the browser (client), and the user can bypass it by sending a direct request using curl or client.js. If we do not validate on the server, empty or incorrect titles can be saved in the database. Therefore, validateBook must always check the title on the server.



