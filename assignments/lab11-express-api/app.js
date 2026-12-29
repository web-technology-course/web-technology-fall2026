// author: KhadijaBibi57
// Lab 11: the books API. The books live in an ARRAY in memory.
// This file BUILDS the app and exports it. server.js starts it.

import express from "express";

export const app = express();

// ---------- Middleware ----------

// C8: Logger
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

// JSON body parser
app.use(express.json());

// C9 + C10 + C11: Book validation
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

  req.body = {
    title: body.title.trim(),
    author: body.author.trim(),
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

// B1: GET all books or search by title
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (typeof q === "string" && q.length > 0) {
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(q.toLowerCase())
    );

    return res.json(filtered);
  }

  res.json(books);
});

// C7: Get one book (convert ID text to number)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// B2 + B3: Create a book
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
  };

  books.push(book);
  res.status(201).json(book);
});

// B4: Update a book
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json(book);
});

// B5: Delete a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const removedBook = books.splice(index, 1)[0];
  res.json(removedBook);
});

// Keep this route
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// C12: Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.status === 400 || err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});