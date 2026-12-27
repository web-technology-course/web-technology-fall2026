// author: MahnoorRashid14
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
  const body = req.body ?? {};
  if (typeof body.title !== "string" || body.title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  if (body.title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }
  if (typeof body.author !== "string" || body.author.trim() === "") {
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

app.get("/books", (req, res) => {
  const q = req.query.q;
  if (!q) {
    return res.json(books);
  }
  const word = String(q).toLowerCase();
  const result = books.filter((b) => b.title.toLowerCase().includes(word));
  res.json(result);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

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

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }
  const removed = books.splice(index, 1)[0];
  res.json(removed);
});

// A route that fails on purpose, so you can see the error handler work. Keep it.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.status === 400 || err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});