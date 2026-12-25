// author: sababukhari
// Lab 11: the books API.

import express from "express";

export const app = express();

// Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);
app.use(express.json());

// Book validation middleware
function validateBook(req, res, next) {
  const body = req.body ?? {};

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }

  if (typeof body.author !== "string" || body.author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }

  if (body.title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  req.validatedBook = {
    title: body.title.trim(),
    author: body.author.trim(),
  };

  next();
}

// Books data
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

let nextId = 3;

// GET all books and search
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

// GET one book
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// POST new book
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.validatedBook.title,
    author: req.validatedBook.author,
  };

  books.push(book);
  res.status(201).json(book);
});

// PUT update book
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.validatedBook.title;
  book.author = req.validatedBook.author;

  res.status(200).json(book);
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const removedBook = books.splice(index, 1)[0];
  res.json(removedBook);
});

// Test error route
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});