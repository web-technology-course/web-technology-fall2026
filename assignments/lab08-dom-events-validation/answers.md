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

Your answer:The script tag is placed at the end of the body so that the browser loads the HTML elements before running the JavaScript code. If the script is moved into the head without using defer, JavaScript may run before the page elements are created. In that case, document.querySelector("#title") would return null, and trying to change its text or style would cause an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:The event.preventDefault() method stops the browser from performing the default form submission, which normally reloads the page. Without it, the page reloads and the JavaScript message may disappear before the user can see it. The server must check the name again because browser-side validation can be bypassed or changed by users. Server-side validation helps ensure that only valid data is accepted.
