# Lab 10 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number):200
- W3 Which status code does your server send for `/abc` (a number):404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules
## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. What is the difference between the client and the server? In this lab, which program is the client, which is the server, and where does `server.js` run?

Your answer:
1. The client sends a request to the server.
2. The server receives the request and sends back a response.
3. In this lab, the web browser is the client.
4. The server.js file is the server program, running in the Node.js environment in GitHub Codespaces.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: 
1. The visits variable starts at 0 when the server starts.
2. Every time someone requests /visits, the counter increases by one.
3. When the server stops and starts again, the counter resets to 0.
3. This happens because the variable is stored in memory, not in a permanent database.
