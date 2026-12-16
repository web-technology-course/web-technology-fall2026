
// author: Ayesha-Kaleem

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
const menu = [
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 40 },
  { name: "Biryani", price: 250 },
  { name: "Lassi", price: 90 },
];

// Count visits to the /visits route.
let visits = 0;

// This function runs once for EVERY request that arrives.
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    // B2: Welcome message
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");

  } else if (req.url === "/menu") {
    // B3: Send the menu as JSON
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));

  } else if (req.url === "/visits") {
    // C6: Count visits to this route
    visits++;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));

  } else if (req.url === "/cheap") {
    // C7: Find menu items costing less than 100
    const cheap = [];

    for (const item of menu) {
      if (item.price < 100) {
        cheap.push(item);
      }
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(cheap));

  } else {
    // B4: Return 404 for unknown routes
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
