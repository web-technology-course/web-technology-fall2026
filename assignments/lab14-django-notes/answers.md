# Lab 14 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which command WRITES a new migration file (makemigrations / migrate):
- W2 Which command APPLIES the migrations to the database (makemigrations / migrate):
- W3 In MVT, which part is the function that handles the request (model / view / template):
- W4 `Note.objects.____()` gives every note, like `Note.find()` in Mongoose. Which word fills the gap (all / get / create):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. You committed the new file in `notes/migrations/` but not `db.sqlite3`. What does a migration file record, and why does the migration file belong in Git when the database file does not?

Your answer:A migration file records changes made to the database structure, such as adding a new field to a model. It belongs in Git because other developers and testing systems need it to recreate the same database structure. The db.sqlite3 file contains actual database records and is usually not committed because each developer or testing system can create its own database.

## Q2. Before your fix in Part C, the Delete button gave "403 Forbidden". Why did Django refuse it, and what does the CSRF token protect against?

Your answer:Django refused the Delete request because the POST form did not contain a valid CSRF token. A CSRF token protects a website against Cross-Site Request Forgery attacks by helping Django verify that a request was submitted through a trusted form from the website.
