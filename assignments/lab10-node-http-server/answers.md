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

Your answer: The client is the program that asks for something, while the server is the program that listens for those requests and sends back a response. In this lab the browser or `curl` is the client, and `server.js` is the server. `server.js` runs on our own computer using Node.js, not in the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: The `visits` variable is declared outside `createServer`, so the same variable stays in memory and keeps its value between requests while the server is running. When we stop the server and start it again, the count goes back to zero because a new Node process starts and runs `let visits = 0;` again. The old value was only in memory and was never saved anywhere.
