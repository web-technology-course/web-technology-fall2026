
// author: ayeshasaad07
// Lab 11: the books API.

import express from "express";

export const app = express();

// ---------- Middleware ----------

// C8: Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);

// JSON body parser
app.use(express.json());

// C9 + C10 + C11: Validation middleware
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

  req.body = {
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

// B1: GET /books with optional search query
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (q === undefined) {
    return res.json(books);
  }

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(q.toLowerCase())
  );

  res.json(filteredBooks);
});

// C7: GET one book by ID
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// B2 + B3 + C9: POST /books
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author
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

  res.json(book);
});

// B5: DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = books.findIndex((b) => b.id === id);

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

// C12: Error handler (must be LAST)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});


