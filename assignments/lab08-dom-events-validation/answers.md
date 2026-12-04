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
The <script> tag is placed at the end of the <body> so that all HTML elements are loaded before JavaScript runs. If it were moved into the <head> without using defer, document.querySelector("#title") would return null because the element might not have been created yet. As a result, JavaScript would not be able to access or modify the title element and could produce an error.


## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:
event.preventDefault() stops the browser from performing the form's default action, such as reloading the page when the form is submitted. When it was missing, the page reloaded and the form data or result could disappear before the JavaScript handled it properly. The server must check the name again because users can bypass browser-side validation or send incorrect data directly to the server. Server-side validation helps keep the application secure and ensures that only valid data is accepted.