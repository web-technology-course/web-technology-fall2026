// author: javeriashakeel01
// Lab 12: the books API from Lab 11, with the array replaced by MongoDB through Mongoose.

import express from "express";
import mongoose from "mongoose";
import { Book } from "./models/Book.js";

export const app = express();

// ---------- Middleware ----------
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

function validateBook(req, res, next) {
  const { title, author } = req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }

  if (typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({ error: "author is required" });
  }

  next();
}

// B2: Check whether the ID is valid
function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: "Book not found" });
  }

  next();
}

app.use(logger);
app.use(express.json());

// ---------- Routes ----------

// GET /books
app.get("/books", async (req, res) => {
  try {
    const filter = {};

    if (req.query.author) {
      filter.author = req.query.author;
    }

    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// B2: GET one book
app.get("/books/:id", checkId, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// B3: POST a new book
app.post("/books", validateBook, async (req, res) => {
  try {
    const book = await Book.create({
      title: req.body.title.trim(),
      author: req.body.author.trim()
    });

    res.status(201).json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// B4: PUT update a book
app.put("/books/:id", checkId, validateBook, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title.trim(),
        author: req.body.author.trim()
      },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// B5: DELETE a book
app.delete("/books/:id", checkId, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// C10: Mark a book as read
app.put("/books/:id/read", checkId, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ---------- Error handler: LAST ----------
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;

  console.error("Error:", err.message);

  res.status(status).json({
    error: status === 500 ? "Something went wrong" : "Bad request"
  });
});
