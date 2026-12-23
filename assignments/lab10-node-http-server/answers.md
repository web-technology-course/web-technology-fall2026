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

Your answer:The client is the program that sends requests to the server to get information or services. The server receives these requests, processes them, and sends responses back to the client. In this lab, the web browser is the client, while Node.js runs the server program. The server.js file runs on the computer through Node.js, using the terminal.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:The visits variable keeps counting up because the server stores its value in memory while it is running. Each new request increases the count by one, so the value continues from the previous request. When the server is stopped and started again, the count resets to its initial value because the previous variable value was stored only in temporary memory and was not saved permanently.
