// author: zainabnoor0707

import http from "node:http";

// Leave this line exactly as it is.
const PORT = process.env.PORT || 3000;

// Menu data
const menu = [
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 40 },
  { name: "Biryani", price: 250 },
  { name: "Lassi", price: 90 },
];

// C6: Visit counter
let visits = 0;

// Create HTTP server
const server = http.createServer((req, res) => {

  // B2: Homepage
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");
  }

  // B3: Menu endpoint
  else if (req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  }

  // C6: Visit counter endpoint
  else if (req.url === "/visits") {
    visits++;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));
  }

  // C7: Cheap items endpoint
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