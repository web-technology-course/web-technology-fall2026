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

Your answer:
Putting <script> at the end of <body> lets the browser finish loading the HTML elements first before the JavaScript runs. If it were moved into <head>, document.querySelector("#title") would return null because #title has not been parsed yet, and trying to access .textContent on null would throw a TypeError in the Console.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:
event.preventDefault() stops the browser's default form submission behavior so the page does not reload and lose the DOM message or state. When it was missing, submitting the form reloaded the page right away, and the server still has to validate the name later because client-side JavaScript can be bypassed or disabled by users.
