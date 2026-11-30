# Lab 8 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 The page has two `.tip` paragraphs. How many elements does `document.querySelector(".tip")` give back (a number): 1
- W2 What does `querySelector` give back when nothing matches (one word): null
- W3 A counter starts at 0 and each click runs `count = count + 2`. What does the page show after 4 clicks (a number): 8
- W4 Which property holds what the user typed into an input box (value / textContent): value

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the `<script>` tag go at the end of `<body>`? If it were moved into `<head>`, what would `document.querySelector("#title")` give back, and what would happen next?

Your answer: The script is placed at the end of body so that all the HTML elements are already loaded before the JavaScript runs. If it was moved into head, the browser would run the JavaScript before the h1 exists, so document.querySelector("#title") would give back null. Then trying to change its text would cause an error and the rest of the code would stop working.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer: event.preventDefault() stops the browser from doing its normal form action, which is to reload the page and send the data. When it was missing, the page reloaded on Join, so the welcome message disappeared at once. The server must check the name again later because anyone can change or bypass the JavaScript in the browser, so the browser check alone cannot be trusted.