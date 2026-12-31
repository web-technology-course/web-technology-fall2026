
// author: waqas-hanif

import http from "node:http";

const PORT = process.env.PORT || 3000;

const menu = [
  { name: "Chai", price: 50 },
  { name: "Samosa", price: 40 },
  { name: "Biryani", price: 250 },
  { name: "Lassi", price: 90 }
];

let visits = 0;

const server = http.createServer((req, res) => {

  // Home route
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Lab 10 kitchen!");
  }

  // Menu route
  else if (req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  }

  // Visits route
  else if (req.url === "/visits") {
    visits++;

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ visits: visits }));
  }

  // Cheap items route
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

  // Not found route
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }

});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
