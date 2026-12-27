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

Your answer:
The id in the URL always comes as text, so for /books/1 the value of req.params.id was the text "1", not the number 1. The book in the array has a number id, and the code compared them with ===, so a number and text were never equal and the route always sent 404. I fixed it by converting the text to a number with Number(req.params.id) before searching the array.

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:
A form check only runs in the browser, so a person can skip the form and send a request directly to the API, for example with client.js or another program. The server cannot trust anything that comes from outside, because bad or empty data would then be saved in the books array. Checking again in validateBook means every request is checked in one place, no matter where it came from.