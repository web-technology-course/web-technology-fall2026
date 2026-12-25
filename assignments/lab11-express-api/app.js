// author: sh1163129-png

import express from "express";

const app = express();

// Keep the original starter books array here
// Keep the original starter nextId here

// Logger middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

app.use(logger);
app.use(express.json());

// Validation middleware
function validateBook(req, res, next) {
  const { title, author } = req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "title is required"
    });
  }

  if (title.trim().length > 100) {
    return res.status(400).json({
      error: "title is too long"
    });
  }

  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({
      error: "author is required"
    });
  }

  req.body.title = title.trim();
  req.body.author = author.trim();

  next();
}

// GET all books or search by title
app.get("/books", (req, res) => {
  const { q } = req.query;

  if (q !== undefined) {
    const result = books.filter(book =>
      book.title.toLowerCase().includes(q.toLowerCase())
    );

    return res.json(result);
  }

  res.json(books);
});

// GET book by ID (fixed)
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = books.find(book => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  res.json(book);
});

// POST create a new book
app.post("/books", validateBook, (req, res) => {
  const { title, author } = req.body;

  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// PUT update a book
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);

  const book = books.find(book => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.status(200).json(book);
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = books.findIndex(book => book.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  const removedBook = books.splice(index, 1)[0];

  res.json(removedBook);
});

// Keep the boom route
app.get("/boom", (req, res) => {
  throw new Error("Something broke");
});

// Error handler - must be last middleware
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.status === 400) {
    return res.status(400).json({
      error: "Bad request"
    });
  }

  res.status(500).json({
    error: "Something went wrong"
  });
});

// Keep your starter's original server startup
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
