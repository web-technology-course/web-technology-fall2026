// author: farwabatool555
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: logger guard
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}
app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10: validateBook guard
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

  req.validatedBook = {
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

// GET /books -> list every book.
// B1: GET /books?q=word
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (!q) {
    return res.json(books);
  }
  const word = String(q).toLowerCase();
  res.json(books.filter((b) => b.title.toLowerCase().includes(word)));
});

// GET /books/2 -> one book.
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// B2 + B3: POST /books
app.post("/books", validateBook, (req, res) => {
  const { title, author } = req.validatedBook;
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json(book);
});

// B4: PUT /books/:id
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.validatedBook.title;
  book.author = req.validatedBook.author;
  res.json(book);
});

// B5: DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }
  const removedBook = books.splice(index, 1)[0];
  res.json(removedBook);
});

// A route that fails on purpose, so you can see the error handler work. Keep it.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// C12: error handler, LAST, with four parameters
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});