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

Your answer: 1. The browser reads HTML from top to bottom.
2. Placing the script at the end allows HTML elements to load first.
3. If the script is placed in the head, #title may not exist when JavaScript runs.
4. querySelector("#title") returns null, and accessing .textContent can cause an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer: 1. It stops the browser's default form submission behavior.
2. Without it, the page may reload after submitting the form.
3. The entered information or displayed message may be lost.
4. The server must check the name again because users can bypass JavaScript validation and send requests directly.
