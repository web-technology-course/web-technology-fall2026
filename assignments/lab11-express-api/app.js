
// author: SherAli45
// Lab 11: the books API.

import express from "express";

export const app = express();

// ---------- Middleware ----------

// C8: Logger middleware
const logger = (req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
};

app.use(logger);

// C9 + C10: Book validation middleware
const validateBook = (req, res, next) => {
  const { title, author } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }

  if (typeof author !== "string" || !author.trim()) {
    return res.status(400).json({ error: "author is required" });
  }

  if (title.trim().length > 100) {
    return res.status(400).json({ error: "title is too long" });
  }

  req.validatedBook = {
    title: title.trim(),
    author: author.trim(),
  };

  next();
};

app.use(express.json());

// ---------- Data ----------
const books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
];

let nextId = 3;

// ---------- Routes ----------

// B1: GET all books with optional search
app.get("/books", (req, res) => {
  const q = req.query.q;

  if (typeof q === "string") {
    const filteredBooks = books.filter((book) =>
      book.title.toLowerCase().includes(q.toLowerCase())
    );
    return res.json(filteredBooks);
  }

  res.json(books);
});

// C7: GET one book
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});

// B2 + B3: POST create book
app.post("/books", validateBook, (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.validatedBook.title,
    author: req.validatedBook.author,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// B4: PUT update book
app.put("/books/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  books[index] = {
    id,
    title: req.validatedBook.title,
    author: req.validatedBook.author,
  };

  res.json(books[index]);
});

// B5: DELETE book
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

// C12: Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Bad request" });
  }

  res.status(500).json({ error: "Something went wrong" });
});
