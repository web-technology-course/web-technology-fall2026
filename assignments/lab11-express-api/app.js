
// author: Sahresh
// Lab 11: the books API. The books live in an ARRAY in memory, so they are lost when the server stops.
// This file BUILDS the app and exports it. server.js starts it. Never call app.listen in this file.

import express from "express";

export const app = express();

// ---------- Middleware: every request walks through these, top to bottom ----------

// TODO C8: write the logger guard here, ABOVE express.json(), and switch it on with app.use(logger).

function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

app.use(express.json());   // reads a JSON body and puts it in req.body

// TODO C9 + C10: write the validateBook guard here.

function validateBook(req, res, next) {
  const body = req.body ?? {};

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }

  if (typeof body.author !== "string" || body.author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }

  const title = body.title.trim();

  if (title.length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  req.body = {
    title,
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

// GET /books -> list every book.
// TODO B1: also handle GET /books?q=word (only books whose title contains the word).
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (q) {
    const search = q.toLowerCase();

    return res.json(
      books.filter((book) =>
        book.title.toLowerCase().includes(search)
      )
    );
  }

  res.json(books);
});

// GET /books/2 -> one book. This route has a BUG (Part C7): it always answers 404.
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// TODO B2 + B3: POST /books

app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author
  };

  books.push(book);
  res.status(201).json(book);
});

// TODO B4: PUT /books/:id

app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json(book);
});

// TODO B5: DELETE /books/:id

app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const [removedBook] = books.splice(index, 1);
  res.json(removedBook);
});

// A route that fails on purpose, so you can see the error handler work. Keep it.
app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// TODO C12: the error handler goes here, LAST, with four parameters.

app.use((err, req, res, next) => {
  console.error(err.message);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});
