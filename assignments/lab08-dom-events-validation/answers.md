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

Your answer:The <script> tag is placed at the end of the <body> so that all HTML elements are loaded before JavaScript starts running. If it were moved into the <head> without using defer, document.querySelector("#title") would return null because the title element would not have been created yet. When JavaScript tried to change its text using .textContent, it would produce an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:The event.preventDefault() method stops the browser from performing the form's default submission action, which normally reloads the page. When it was missing, the page reloaded after clicking the Join button, so the message could disappear before the user could read it. The server must check the name again because JavaScript validation can be bypassed, and server-side validation helps ensure that the submitted information is safe and valid.
