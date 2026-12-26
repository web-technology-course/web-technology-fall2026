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

Your answer: The client sends requests for data or pages, while the server listens for those requests and sends back responses. In this lab, the web browser (or `curl`) is the client, `server.js` is the server, and `server.js` runs in Node.js in the terminal on my computer rather than inside the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: `visits` keeps counting up because it is declared outside the `createServer` callback function, so it stays in memory across every incoming request while the server is running. When you stop the server and start it again, the count resets to `0` because the old Node process ends and its memory is cleared before the new process starts fresh.