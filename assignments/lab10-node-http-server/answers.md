
# Lab 10 — Part D answers

## One-word answers

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number): 200
- W3 Which status code does your server send for `/abc` (a number): 404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules

## Explain it

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer:

A client is a program that sends requests to a server. A server receives those requests and sends responses back to the client. In this lab, the web browser is the client, and the server is created using Node.js. The `server.js` file runs on my computer.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:

The `visits` variable keeps counting up because every time someone visits the `/visits` route, the program adds one to the counter. The variable keeps its value in memory while the server is running. When I stop and start the server again, the count resets to zero because the variable is initialized again.
