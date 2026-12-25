// author: your-github-username
// Lab 11: Books API

import express from "express";

export const app = express();

// Middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);
app.use(express.json());

// Book validation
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

  next();
}

// Data
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

let nextId = 3;

// GET all books and search by title
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (typeof q === "string") {
    const result = books.filter((b) =>
      b.title.toLowerCase().includes(q.toLowerCase())
    );
    return res.json(result);
  }

  res.json(books);
});

// GET a single book
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// POST a new book
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };

  books.push(book);
  res.status(201).json(book);
});

// PUT an existing book
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.body.title.trim();
  book.author = req.body.author.trim();

  res.json(book);
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex(
    (b) => b.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const removed = books.splice(index, 1)[0];
  res.json(removed);
});

// Error testing route
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});