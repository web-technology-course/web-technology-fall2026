# Lab 8 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 The page has two `.tip` paragraphs. How many elements does `document.querySelector(".tip")` give back (a number):
- W2 What does `querySelector` give back when nothing matches (one word):
- W3 A counter starts at 0 and each click runs `count = count + 2`. What does the page show after 4 clicks (a number):
- W4 Which property holds what the user typed into an input box (value / textContent):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the `<script>` tag go at the end of `<body>`? If it were moved into `<head>`, what would `document.querySelector("#title")` give back, and what would happen next?

Your answer:The script tag goes at the end of the body so the HTML elements load before JavaScript runs.
If it is moved into the head without defer, document.querySelector("#title") may return null because the title element has not loaded yet. The next line will cause an error when JavaScript tries to change its text.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:event.preventDefault() stops the form from submitting in the normal way and prevents the page from reloading.
When it was missing, the page reloaded and the welcome message was not displayed properly. The server must check the name again because users can bypass JavaScript and send incorrect or empty data directly to the server.
