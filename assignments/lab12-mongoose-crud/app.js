// author: manan8989-png
// Lab 12: the books API from Lab 11, with the array replaced by MongoDB through Mongoose.
// This file BUILDS the app and exports it. It never connects and never listens:
// server.js (npm start) and practice-server.js (npm run practice) do that, and so do the tests.
// Never write a connection string in this file. It lives only in .env.

import express from "express";
import mongoose from "mongoose";
import { Book } from "./models/Book.js";

export const app = express();

// ---------- Middleware (the same guards as Lab 11) ----------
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

// B2: an id that is not a valid MongoDB id can never match a book, so answer 404 right away.
function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: "Book not found" });
  }
  next();
}

app.use(logger);
app.use(express.json());

// ---------- Routes: every database call is awaited, inside try / catch ----------

// GET /books -> every book, or only one author's books with ?author=Name.
app.get("/books", async (req, res) => {
  try {
    const author = req.query.author;
    const filter = typeof author === "string" ? { author: author } : {};
    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /books/:id -> one book.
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

// POST /books -> save a new book. Copy only title and author from the body.
app.post("/books", validateBook, async (req, res) => {
  try {
    const { title, author } = req.body;
    const book = await Book.create({ title: title, author: author });
    res.status(201).json(book);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// PUT /books/:id -> change the title and author of one book.
app.put("/books/:id", checkId, validateBook, async (req, res) => {
  try {
    const { title, author } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title: title, author: author },
      { returnDocument: "after", runValidators: true }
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

// DELETE /books/:id -> remove one book and answer with it.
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

// C10: PUT /books/:id/read -> mark one book as read.
app.put("/books/:id/read", checkId, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { returnDocument: "after" }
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

// ---------- Error handler: four parameters, and LAST ----------
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  console.error("Error:", err.message);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "Bad request" });
});
