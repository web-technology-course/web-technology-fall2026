# Lab 10 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number):
- W2 Which status code means "OK" (a number):
- W3 Which status code does your server send for `/abc` (a number):
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer:A client is a program that sends requests to get information, while a server receives requests and sends responses back. In this lab, the web browser is the client and server.js is the server. The server runs on my computer using Node.js, and the browser connects to it through localhost.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:The visits variable is written outside the server function, so it keeps its value between requests. Every time someone opens the /visits route, the value increases by one. When I stop the server and start it again, the count becomes zero because the program starts fresh and the variable is created again.
