 // author: ayeshasaad07

import http from "node:http";

// PORT for testing
const PORT = process.env.PORT || 3000;

// Menu items
const menu = [
  { name: "Biryani", price: 250 },
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 80 },
  { name: "Lassi", price: 90 },
];

// Visit counter
let visits = 0;

// Create HTTP server
const server = http.createServer((req, res) => {

  // B2: Home route
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");
  }

  // B3: Menu route
  else if (req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  }

  // C6: Visits counter
  else if (req.url === "/visits") {
    visits = visits + 1;

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));
  }

  // C7: Cheap items
  else if (req.url === "/cheap") {
    const cheap = [];

    for (let i = 0; i < menu.length; i++) {
      if (menu[i].price < 100) {
        cheap.push(menu[i]);
      }
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(cheap));
  }

  // B4: Not found
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

// Start server
server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
