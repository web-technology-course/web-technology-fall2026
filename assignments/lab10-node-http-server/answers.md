
# Lab 10 – Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number): 200
- W3 Which status code does your server send for `/abc` (a number): 404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and what does each do?

Your answer:

A client is a program that sends requests to another program, while a server receives those requests and sends back responses. In this lab, the web browser acts as the client and the Node.js HTTP server is the server. The server runs on my computer using Node.js and listens for requests on port 3000.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again?

Your answer:

The visits variable keeps counting up because it is stored in the server program's memory while the server is running. Every time a request is sent to the `/visits` route, the `visits++` statement increases its value by one. When I stop and start the server again, the count resets to zero because the variable is created again and its previous value was not saved permanently.
