// The schema says what a book looks like. The model (Book) is the tool we use to talk to the "books" collection.
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  author: { type: String, required: true, trim: true, maxlength: 100 },
  read: { type: Boolean, default: false },
});

export const Book = mongoose.model("Book", bookSchema);   // Mongoose stores these in a collection named "books"
