
// author: chand-khan824
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware ----------

// C8: Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

app.use(express.json());

// C9 + C10 + C11: Validation middleware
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

  req.validatedBook = {
    title: body.title.trim(),
    author: body.author.trim()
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

// B1: GET all books or search books
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (q) {
    const result = books.filter((book) =>
      book.title.toLowerCase().includes(q.toLowerCase())
    );

    return res.json(result);
  }

  res.json(books);
});

// C7: GET book by ID (bug fixed)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// B2 + B3 + C9 + C11: POST create book
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.validatedBook.title,
    author: req.validatedBook.author
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// B4 + C10: PUT update book
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.validatedBook.title;
  book.author = req.validatedBook.author;

  res.status(200).json(book);
});

// B5: DELETE book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex(
    (b) => b.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const removedBook = books.splice(index, 1)[0];

  res.json(removedBook);
});

// Keep the boom route
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// C12: Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    "body" in err
  ) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({
    error: "Something went wrong"
  });
});
