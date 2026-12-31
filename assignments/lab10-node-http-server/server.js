// author: Shameen-Zahra

// Lab 10. Your first server. Follow Parts B and C of README.md.
// Replace "your-github-username" on the first line with your own GitHub
// username, and keep that line.
// Start it with:  npm start   (or:  node server.js)   Stop it with Ctrl + C.
// After EVERY change: stop the server and start it again.

import http from "node:http";

// The tests give your server a free door number in PORT.
// Leave this line exactly as it is.
const PORT = process.env.PORT || 3000;

// Our data lives in a plain array, like in L14.
// B3: add a fourth item of your own here.
const menu = [
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 40 },
  { name: "Biryani", price: 250 },
  { name: "Lassi", price: 90 },
];

// C6: the counter lives OUTSIDE the function, so it remembers between requests.
let visits = 0;

// This function runs once for EVERY request that arrives.
// req = the request (what the client asked for), res = the response we send back.
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    // B2
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");
  } else if (req.url === "/menu") {
    // B3
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  } else if (req.url === "/visits") {
    // C6
    visits = visits + 1;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));
  } else if (req.url === "/cheap") {
    // C7
    const cheap = [];
    for (let i = 0; i < menu.length; i++) {
      if (menu[i].price < 100) {
        cheap.push(menu[i]);
      }
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(cheap));
  } else {
    // B4: the bug was status 200. A page that does not exist must say 404.
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});