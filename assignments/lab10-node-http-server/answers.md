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
The client (your web browser) sends requests; the server (the Node.js program server.js) waits for them and sends back responses.server.js runs in Node.js, not in the browser, typically on your own computer (started with node server.js and visited at localhost).
## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer:
visits is declared outside the request handler, so it stays in the running server's memory and each request adds to the same variable.Stopping the server erases that memory, so on restart the count begins again from its initial value (usually 0), because it was never saved to a file or database.