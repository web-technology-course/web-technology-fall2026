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

Your answer: The client is the program that sends a request, and the server is the program that sends back a response. In this lab, the browser is the client and  my Node HTTP server, server.js, is the server. The server.js file runs on my computer in Node, not in the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: The visits variable keeps counting because it is written outside the request function, so it is not created again for every request. When I stop the server and start it again, the count starts from 0 again. This happens because the value was only stored in memory and was not saved in a file or database.
