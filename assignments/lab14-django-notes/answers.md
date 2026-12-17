# Lab 14 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 Which command WRITES a new migration file (makemigrations / migrate): makemigrations
- W2 Which command APPLIES the migrations to the database (makemigrations / migrate): migrate
- W3 In MVT, which part is the function that handles the request (model / view / template): view
- W4 `Note.objects.____()` gives every note, like `Note.find()` in Mongoose. Which word fills the gap (all / get / create): all

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. You committed the new file in `notes/migrations/` but not `db.sqlite3`. What does a migration file record, and why does the migration file belong in Git when the database file does not?

Your answer:
A migration file records a change to the database schema (like creating a table or adding a field) as Python code. It belongs in Git because it is source code that lets anyone rebuild the same tables with migrate, while db.sqlite3 is a local, machine-specific data file that can be regenerated and should be in .gitignore.

## Q2. Before your fix in Part C, the Delete button gave "403 Forbidden". Why did Django refuse it, and what does the CSRF token protect against?

Your answer:
Django refused the POST because my delete form had no {% csrf_token %}, so the request couldn't be verified as coming from my own page. The CSRF token protects against Cross-Site Request Forgery, where a malicious site tricks a logged-in user's browser into sending unwanted requests (like deleting notes) to my site.