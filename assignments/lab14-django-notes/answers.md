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

Your answer: A migration file records the changes to the database structure, such as adding a new field to a model, so Django knows how to update any database. It belongs in Git because other computers and the test server need it to build the same tables, while `db.sqlite3` only holds our local data and can be created again by running `migrate`.

## Q2. Before your fix in Part C, the Delete button gave "403 Forbidden". Why did Django refuse it, and what does the CSRF token protect against?

Your answer: Django refuses a POST form that does not include a CSRF token, and the Delete form was missing `{% csrf_token %}`, so Django answered 403 Forbidden. The CSRF token protects against cross-site request forgery, where another website tries to make the browser of a logged-in user send a request that changes or deletes data on our site.
