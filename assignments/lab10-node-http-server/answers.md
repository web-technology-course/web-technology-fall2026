
# Lab 10 — Part D answers

## One-word answers

- W1 In `http://localhost:3000/menu`, which part is the port (a number): 3000
- W2 Which status code means "OK" (a number): 200
- W3 Which status code does your server send for `/abc` (a number): 404
- W4 Which folder holds the downloaded packages and never goes to GitHub (one word): node_modules

## Short explanations

### Q1. Explain the difference between a client and a server. In your Lab 10 work, which program is the client, which program is the server, and where does server.js run?

A client is a program that sends requests to a server. A server receives those requests and sends responses back to the client. In my Lab 10 work, the browser or curl acts as the client, while server.js is the server program. The server.js file runs on my computer using Node.js.

### Q2. Why does the visits number increase when you refresh /visits? What happens to the number when you stop and restart the server, and why?

The visits number increases because the server adds 1 to the visits variable every time it receives a request to /visits. The variable is declared outside the request handler, so its value is maintained while the server is running. When I stop and restart the server, the visits number resets to 0 because the program starts again and initializes the variable again.
