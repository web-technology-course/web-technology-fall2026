// author: ayeshasaad07
import express from "express";

export const app = express();

// Starter data (keep whatever initial books/nextId your starter file provided)
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];
let nextId = 3;

// --- Part C: Logger Middleware ---
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

// Mount logger BEFORE express.json() and all routes
app.use(logger);
app.use(express.json());

// --- Part C: Validation Middleware ---
function validateBook(req, res, next) {
  const { title, author } = req.body ?? {};

  // Check title first
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  // Check author second
  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }

  next();
}

// --- Part B: Routes ---

// GET /books (with optional ?q= search query)
app.get("/books", (req, res) => {
  const { q } = req.query;
  if (typeof q === "string" && q.length > 0) {
    const search = q.toLowerCase();
    const filtered = books.filter((b) =>
      b.title.toLowerCase().includes(search)
    );
    return res.json(filtered);
  }
  res.json(books);
});

// GET /books/:id (Part C bug fix: convert req.params.id to Number!)
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

// POST /books
app.post("/books", validateBook, (req, res) => {
  const title = req.body.title.trim();
  const author = req.body.author.trim();

  // Only copy id, title, and author (extra fields are dropped)
  const newBook = {
    id: nextId++,
    title,
    author,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id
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

// DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const [removed] = books.splice(index, 1);
  res.json(removed);
});

// Keep the /boom route for testing the error handler
app.get("/boom", (req, res) => {
  throw new Error("Boom!");
});

// --- Part C: Error-Handling Middleware (MUST be last & have 4 parameters) ---
app.use((err, req, res, next) => {
  console.error(err.message);

  // Broken JSON sent to express.json() triggers a SyntaxError with status 400
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});
