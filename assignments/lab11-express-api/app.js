// author: khalilahmad214968-jpg
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);
app.use(express.json());   // reads a JSON body and puts it in req.body

function validateBook(req, res, next) {
  const { title, author } = req.body ?? {};
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }
  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }
  next();
}

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// ---------- Routes ----------

// GET /books -> list every book, or only titles containing ?q=word.
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (typeof q === "string" && q !== "") {
    const word = q.toLowerCase();
    return res.json(books.filter((b) => b.title.toLowerCase().includes(word)));
  }
  res.json(books);
});

// GET /books/2 -> one book.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// POST /books -> create a book.
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id -> replace title and author.
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title.trim();
  book.author = req.body.author.trim();
  res.json(book);
});

// DELETE /books/:id -> remove a book.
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

// ---------- Error handler: four parameters, and LAST ----------
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  console.error(err.message);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "Bad request" });
});
