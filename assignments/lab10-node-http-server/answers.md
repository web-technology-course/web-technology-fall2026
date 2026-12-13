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

Your answer: The client which is the Brave browser in this lab sends a request and the server receives it and returns a response. The server is Node.js which runs the `server.js` file on your own computer, not inside the browser.

## Q2. Why does `visits` keep counting up from one request to the next? What happens to the count when you stop the server and start it again, and why?

Your answer: The visit count increases because every request to the `/visits` route runs `visits++` which adds 1 to the `visits` variable in `server.js`. If you stop the server and start it again the count goes back to `0`. This happens because `visits` is stored only in the server's memory while it is running, not in a database or a permanent file.
