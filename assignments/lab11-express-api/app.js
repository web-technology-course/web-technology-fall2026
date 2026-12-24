// author: manan8989-png
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: log only the method and URL, never the request body.
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10 + C11: check the title and author before a POST or PUT changes anything.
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

// GET /books -> list every book, or only books whose title contains ?q=.
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (typeof q === "string" && q.trim() !== "") {
    const word = q.trim().toLowerCase();
    const found = books.filter((book) => book.title.toLowerCase().includes(word));
    return res.json(found);
  }
  res.json(books);
});

// GET /books/2 -> one book. req.params.id is text, so turn it into a number first.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// POST /books -> create a book, copying only title and author from the body.
app.post("/books", validateBook, (req, res) => {
  const { title, author } = req.body;
  const book = { id: nextId++, title: title, author: author };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id -> change the title and author of an existing book.
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  const { title, author } = req.body;
  book.title = title;
  book.author = author;
  res.json(book);
});

// DELETE /books/:id -> remove that book and answer with the book that was removed.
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

// C12: the error handler goes last, with four parameters. Never send err.message to the client.
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "Bad request" });
});
