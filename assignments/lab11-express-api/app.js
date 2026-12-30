// author: hamzakhan0073000-arch
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// C8: logger prints only the method and URL, never the body.
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}
app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// C9 + C10 + C11: validate and trim the title and author before saving.
function validateBook(req, res, next) {
  const body = req.body ?? {};
  const title = body.title;
  const author = body.author;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }
  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  req.body = { title: title.trim(), author: author.trim() };
  next();
}

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// ---------- Routes ----------

// GET /books -> list every book, or only the titles matching ?q=word.
app.get("/books", (req, res) => {
  if (req.query.q === undefined) {
    return res.json(books);
  }
  const word = String(req.query.q).toLowerCase();
  const matches = [];
  for (let i = 0; i < books.length; i++) {
    if (books[i].title.toLowerCase().includes(word)) {
      matches.push(books[i]);
    }
  }
  res.json(matches);
});

// GET /books/2 -> one book (C7: convert the text id into a number first).
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// B2 + B3: POST /books -> create a book with the next id.
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
  };
  books.push(book);
  res.status(201).json(book);
});

// B4: PUT /books/:id -> update the title and author of an existing book.
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

// B5: DELETE /books/:id -> remove the book and answer the removed book.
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

// C12: the error handler goes LAST, with four parameters.
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status || err.statusCode;
  if (status >= 400 && status < 500) {
    return res.status(400).json({ error: "Bad request" });
  }
  res.status(500).json({ error: "Something went wrong" });
});
