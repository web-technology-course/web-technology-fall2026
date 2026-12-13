# Lab 8 — Part D answers

## One-word answers

Write ONE word or number after each colon. Don't change anything else on the line.

- W1 The page has two `.tip` paragraphs. How many elements does `document.querySelector(".tip")` give back (a number):1
- W2 What does `querySelector` give back when nothing matches (one word):null
- W3 A counter starts at 0 and each click runs `count = count + 2`. What does the page show after 4 clicks (a number):8
- W4 Which property holds what the user typed into an input box (value / textContent):value

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Why does the `<script>` tag go at the end of `<body>`? If it were moved into `<head>`, what would `document.querySelector("#title")` give back, and what would happen next?

Your answer:The <script> tag goes at the end of <body> so the browser finishes reading and building all the HTML elements on the page before the JavaScript starts running. If it were moved into <head>, the script would run before #title exists, so document.querySelector("#title") would return null and trying to change its .textContent would crash with an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer: event.preventDefault() stops the browser's default behavior of reloading the page when a form is submitted, which is why the page kept refreshing and wiping out the message when it was missing. The server must still validate the name later because a user can easily disable or bypass JavaScript in their browser and send empty or invalid data directly to the server.
