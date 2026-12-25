// The schema says what a book looks like. The model (Book) is the tool we use to talk to the "books" collection.
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  // TODO B1: title  -> text, required, trim the spaces, at most 100 characters
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },

  // TODO B1: author -> text, required, trim the spaces, at most 100 characters
  author: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },

  // TODO C8: read   -> true/false, and false when nobody says otherwise
  read: {
    type: Boolean,
    default: false
  }
});

export const Book = mongoose.model("Book", bookSchema);   // Mongoose stores these in a collection named "books"
