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

Your answer:A migration file records changes made to the database structure, such as adding a new field to a model. It belongs in Git so other developers and the test system can apply the same changes to their own databases. The database file does not need to be committed because it contains local data and can be created again using migrations.

## Q2. Before your fix in Part C, the Delete button gave "403 Forbidden". Why did Django refuse it, and what does the CSRF token protect against?

Your answer:Django refused the Delete request because the form did not include a valid CSRF token. A CSRF token protects users from unauthorized requests sent from another website using their logged-in session. Adding {% csrf_token %} to the form allows Django to verify that the request came from the correct website.
