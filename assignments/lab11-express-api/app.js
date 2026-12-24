// author: AreeshaAmeer001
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
  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }
  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  req.body.title = title.trim();
  req.body.author = author.trim();
  next();
}

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// ---------- Routes ----------

// GET /books -> every book, or only titles containing ?q=word
app.get("/books", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  res.json(books.filter((b) => b.title.toLowerCase().includes(q)));
});

// GET /books/2 -> one book
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

app.post("/books", validateBook, (req, res) => {
  const { title, author } = req.body;
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json(book);
});

app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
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

// Error handler: must be LAST and must have four parameters
app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.status === 400) {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});