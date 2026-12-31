// author: Muhammad-Amjad416
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: logger middleware above express.json()
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10 + C11: validateBook middleware
function validateBook(req, res, next) {
  const body = req.body ?? {};
  const { title, author } = body;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }
  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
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

// GET /books -> list every book, or filter by ?q=word (case-insensitive)
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (typeof q === "string" && q.length > 0) {
    const needle = q.toLowerCase();
    const matches = books.filter((b) => b.title.toLowerCase().includes(needle));
    return res.json(matches);
  }
  res.json(books);
});

// GET /books/:id -> fixed string-vs-number comparison
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// B2 + B3: POST /books (only title & author kept)
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// B4 + C10: PUT /books/:id
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title;
  book.author = req.body.author;
  res.status(200).json(book);
});

// B5: DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }
  const [removed] = books.splice(index, 1);
  res.status(200).json(removed);
});

// A route that fails on purpose, so you can see the error handler work. Keep it.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// C12: error handler LAST, with 4 parameters
app.use((err, req, res, next) => {
  console.error(err.message);
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});
