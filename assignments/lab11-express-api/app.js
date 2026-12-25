
// author: farwasadiq
// Lab 11: Books API

import express from "express";

export const app = express();

// ---------- Middleware ----------

// Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);
app.use(express.json());

// ---------- Validation Middleware ----------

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

  next();
}

// ---------- Data ----------

const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

let nextId = 3;

// ---------- GET Routes ----------

// GET all books or search by title
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (!q) {
    return res.json(books);
  }

  const result = books.filter((book) =>
    book.title.toLowerCase().includes(q.toLowerCase())
  );

  res.json(result);
});

// GET one book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// ---------- POST Route ----------

// Create a new book
app.post("/books", validateBook, (req, res) => {
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };

  books.push(book);

  res.status(201).json(book);
});

// ---------- PUT Route ----------

// Update an existing book
app.put("/books/:id", validateBook, (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  book.title = req.body.title.trim();
  book.author = req.body.author.trim();

  res.json(book);
});

// ---------- DELETE Route ----------

// Delete a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex(
    (b) => b.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const [removedBook] = books.splice(index, 1);

  res.json(removedBook);
});

// ---------- Error Testing Route ----------

app.get("/boom", (req, res) => {
  throw new Error("something broke inside the kitchen");
});

// ---------- Error Handler (Must Be Last) ----------

app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});
