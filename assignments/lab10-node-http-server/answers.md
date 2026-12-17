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

Your answer: - A client is a program that sends requests to a server to get information or services. A server receives those requests, processes them, and sends responses back.
 In this lab, the web browser is the client, and our Node.js HTTP server is the server. The server.js file runs on our computer through Node.js and handles requests coming from the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: - The visits variable is declared outside the server's request handler, so it keeps its value in memory while the server is running. Whenever someone visits the /visits endpoint, the server increases the variable by one.
 When we stop the server, its memory is cleared and the variable no longer exists. When we start the server again, visits is initialized to 0, so the counting starts over.
