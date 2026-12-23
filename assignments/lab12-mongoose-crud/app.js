
// author: chand-khan824

import express from "express";
import mongoose from "mongoose";
import Book from "./models/Book.js";

export const app = express();

app.use(express.json());

// Check MongoDB ID
function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({
      error: "Book not found"
    });
  }

  next();
}

// Validate book
function validateBook(req, res, next) {
  const body = req.body ?? {};

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return res.status(400).json({
      error: "title is required"
    });
  }

  if (body.title.trim().length > 100) {
    return res.status(400).json({
      error: "title is too long"
    });
  }

  if (typeof body.author !== "string" || body.author.trim() === "") {
    return res.status(400).json({
      error: "author is required"
    });
  }

  if (body.author.trim().length > 100) {
    return res.status(400).json({
      error: "author is too long"
    });
  }

  next();
}

// GET all books or filter by author
app.get("/books", async (req, res) => {
  try {
    const books = req.query.author
      ? await Book.find({ author: req.query.author })
      : await Book.find();

    return res.json(books);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// GET book by ID
app.get("/books/:id", checkId, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        error: "Book not found"
      });
    }

    return res.json(book);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// POST create book
app.post("/books", validateBook, async (req, res) => {
  try {
    const book = await Book.create({
      title: req.body.title,
      author: req.body.author
    });

    return res.status(201).json(book);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// PUT update book
app.put("/books/:id", checkId, validateBook, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        author: req.body.author
      },
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!book) {
      return res.status(404).json({
        error: "Book not found"
      });
    }

    return res.json(book);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// DELETE book
app.delete("/books/:id", checkId, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        error: "Book not found"
      });
    }

    return res.json(book);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// PUT mark book as read
app.put("/books/:id/read", checkId, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { read: true },
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!book) {
      return res.status(404).json({
        error: "Book not found"
      });
    }

    return res.json(book);

  } catch (err) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
});
