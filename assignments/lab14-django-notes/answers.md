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

Your answer: A migration file records the structural changes made to the Django models (such as adding a new `done` field) so Django can recreate the same database schema anywhere. It belongs in Git so teammates and tests can build an identical empty database schema, whereas `db.sqlite3` contains local binary data that should not be tracked or shared in Git.

## Q2. Before your fix in Part C, the Delete button gave "403 Forbidden". Why did Django refuse it, and what does the CSRF token protect against?

Your answer: Django refused the POST request because the Delete form was missing `{% csrf_token %}` and Django blocks state-changing POST requests without a valid token. The CSRF token protects against Cross-Site Request Forgery attacks, where a malicious website tries to trick a logged-in user's browser into submitting an unwanted action like deleting a note.