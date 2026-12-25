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

Your answer: the problem exists in this code "b.id === req.params.id" id is a number but req.params is text and === checks not just valuse but also datatypes so replace the code with this b.id === Number(req.params.id) number also convert the datatypes so now both are equal. 

## Q2. A web page with a form can already check that the title is not empty. Why must `validateBook` check it again on the server?

Your answer we need to check it on server again because no user can directly request API without user browser form .And if server will not validate then there is a chance that data c=will store in different array so its important to validateBook on server side .
