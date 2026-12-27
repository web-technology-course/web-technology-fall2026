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

Your answer:
The client is the program that sends a request, while the server receives the request and provides a response. In our lab, the web browser works as the client, and Node.js works as the server. The `server.js` file runs on our own computer.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:
The `visits` variable is created outside the server function, so its value is saved while the server is running. Whenever someone opens the `/visits` route, the counter increases by one. If we stop and start the server again, the counter starts from zero because the variable gets a new value.