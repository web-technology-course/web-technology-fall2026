// author: hamzajatoi105
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: logger guard, ABOVE express.json()
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}
app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10 + C11: validateBook guard
function validateBook(req, res, next) {
  const body = req.body ?? {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const author = typeof body.author === "string" ? body.author.trim() : "";

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }
  if (title.length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }
  if (!author) {
    return res.status(400).json({ error: "author is required" });
  }

  req.body = { title, author };
  next();
}

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// ---------- Routes ----------

// B1: GET /books -> list every book, or filter by ?q=word
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (typeof q === "string" && q.length > 0) {
    const word = q.toLowerCase();
    const filtered = books.filter((b) => b.title.toLowerCase().includes(word));
    return res.json(filtered);
  }
  res.json(books);
});

// C7: GET /books/2 -> one book. Fixed by converting req.params.id to Number.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// B2 + B3: POST /books
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// B4: PUT /books/:id
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

// B5: DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }
  const [removed] = books.splice(index, 1);
  res.json(removed);
});

// A route that fails on purpose, so you can see the error handler work. Keep it.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// C12: error handler goes LAST, with four parameters
app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.type === "entity.parse.failed" || err.status === 400) {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});