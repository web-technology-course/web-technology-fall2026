
// author: kaleemyashfa74-oss

// Lab 10. Your first server. Follow Parts B and C of README.md.
// Replace the first-line placeholder with your own GitHub username.
// Start it with: npm start (or: node server.js)
// Stop it with Ctrl + C.
// After EVERY change: stop the server and start it again.

import http from "node:http";

// The tests give your server a free door number in PORT.
// Leave this line exactly as it is.
const PORT = process.env.PORT || 3000;

// Our menu data.
const menu = [
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 40 },
  { name: "Biryani", price: 250 },
  { name: "Lassi", price: 90 }
];

// C6: Visit counter.
let visits = 0;

// This function runs once for every request.
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");

  } else if (req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));

  } else if (req.url === "/visits") {
    visits++;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));

  } else if (req.url === "/cheap") {
    const cheap = [];

    for (const item of menu) {
      if (item.price < 100) {
        cheap.push(item);
      }
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(cheap));

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
