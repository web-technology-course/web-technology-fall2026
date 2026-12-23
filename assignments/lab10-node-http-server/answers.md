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

Your answer:client is a program that sends a request to get information or services, while a server receives the request and sends back a response. In this lab, Google Chrome is the client, and our Node.js program is the server. The server.js file runs on our own computer through Node.js and listens for requests on port 3000.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:The visits variable is declared outside the createServer() function, so it keeps its value between requests while the server is running. Every time someone requests /visits, the value increases by one. When we stop and start the server again, the count resets to zero because the variable is created again when the program starts.
