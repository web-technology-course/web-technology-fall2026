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

Your answer:A client is the browser that sends a request to the server. In this lab, the server is server.js, which runs on my computer using Node.js. It receives requests and sends responses back to the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:The visits number increases whenever someone visits the /visits page. It keeps the previous count because the variable is outside the server function. When I restart the server, the count goes back to zero.
