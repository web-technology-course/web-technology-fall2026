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

Your answer:
The problem was that the route was not finding the correct book using its ID. I fixed it by getting the ID from req.params.id and using it to search for the book. If the book exists, the server returns it; otherwise, it sends a 404 response.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:
We cannot rely only on form validation because users can bypass it or send requests directly to the server. Therefore, validateBook checks the title again to make sure the data is valid before saving it. This helps prevent empty or incorrect data from entering the database.
