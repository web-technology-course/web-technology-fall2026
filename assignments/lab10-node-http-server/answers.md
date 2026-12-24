# Lab 10 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number):3000
- W2 Which status code means "OK" (a number):200
- W3 Which status code does your server send for `/abc` (a number):404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word):node_modules

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer: A client sends requests to the server, and the server receives those requests and sends responses back. In this lab, the browser is the client, and our Node.js server is the server. The server.js file runs on our computer using Node.js.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: The visits variable is declared outside the createServer() function, so its value stays in memory between requests. Every time we open /visits, one is added to the counter. When we stop and restart the server, the count becomes zero again because the variable is initialized again.
