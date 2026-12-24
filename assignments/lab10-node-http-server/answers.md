
# Lab 10 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number): 200
- W3 Which status code does your server send for `/abc` (a number): 404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer:The client is a program that sends requests to get information or services. The server receives these requests and sends responses back to the client. In this lab, the web browser is the client, while server.js is the server program. The server.js file runs on my computer through Node.js.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:The visits variable is declared outside the request handler, so its value remains stored in memory while the server is running. Every time the client sends a request to /visits, the server increases the count by one. When I stop and restart the server, the count starts again from zero because the variable is initialized again.
