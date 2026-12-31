# Lab 10 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number):200
- W3 Which status code does your server send for `/abc` (a number): 404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer:

The client is the program that makes the request and the server is the program which waits for requests and then responds. For this lab the client is the browser (or the test program). The server is server.js which runs in node (on my computer) as opposed to in the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:

As visits is declared outside the request function, the same variable stays in memory whilst the server is running and each /visits request will add 1 to it. When I stop the server the memory is lost and therefore when I start up again the count starts at 0 and the first visit shows as 1. To keep the count I would need to store it somewhere like a file or db.