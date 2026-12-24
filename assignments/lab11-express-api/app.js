// author: zainabnoor0707
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware ----------

// Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

app.use(express.json());

// Book validation middleware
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

  req.body = {
    title: title.trim(),
    author: author.trim(),
  };

  next();
}

// ---------- Data ----------

const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

let nextId = 3;

// ---------- Routes ----------

// GET /books -> list every book or search by title.
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (q) {
    const filteredBooks = books.filter((book) =>
      book.title.toLowerCase().includes(q.toLowerCase())
    );

    return res.json(filteredBooks);
  }

  res.json(books);
});

// GET /books/:id -> get one book.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// POST /books -> create a new book.
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// PUT /books/:id -> replace an existing book.
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);

  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const updatedBook = {
    id: id,
    title: req.body.title,
    author: req.body.author,
  };

  books[index] = updatedBook;

  res.json(updatedBook);
});

// DELETE /books/:id -> delete a book.
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];

  res.json(deletedBook);
});

// Route that intentionally causes an error.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// ---------- Error Handler ----------

app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});