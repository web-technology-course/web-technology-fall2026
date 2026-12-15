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
Your answer: The route compared the :id from the URL, which is always a string, with the numeric id of each book using strict equality (===), so no book ever matched and it fell through to the 404. I fixed it by converting the parameter with Number(req.params.id) (or parseInt) before searching, so the types match and existing books are found.
## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer:
Client-side checks can be bypassed easily, since anyone can disable JavaScript or send a request directly with tools like Postman or curl, so the browser cannot be trusted. Server-side validation is the real safeguard that keeps empty or invalid data from ever being saved, whatever the client sends.