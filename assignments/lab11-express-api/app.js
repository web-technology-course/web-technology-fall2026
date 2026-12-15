// author: Shameen-Zahra
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: the logger prints the method and the url. It never prints the body.
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}
app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10 + C11: the validateBook guard.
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
  next();
}

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// ---------- Routes ----------

// B1: GET /books and GET /books?q=word
app.get("/books", (req, res) => {
  const q = req.query.q;
  if (q === undefined) {
    return res.json(books);
  }
  const word = String(q).toLowerCase();
  const found = [];
  for (let i = 0; i < books.length; i++) {
    if (books[i].title.toLowerCase().includes(word)) {
      found.push(books[i]);
    }
  }
  res.json(found);
});

// C7: the bug was req.params.id. It is TEXT ("1"), but b.id is a NUMBER (1),
// and "1" === 1 is never true. Number(...) turns the text into a number.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// B2 + B3: POST /books copies ONLY title and author (trimmed) from the body.
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// B4: PUT /books/:id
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

// B5: DELETE /books/:id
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

// C12: the error handler goes LAST and has FOUR parameters.
app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.type === "entity.parse.failed" || err.status === 400) {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});