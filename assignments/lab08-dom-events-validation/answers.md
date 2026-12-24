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

Your answer:We put script at the end of body so that all the HTML loads first, then our JS runs. If we put it in head, then querySelector("#title") would give null because title is not loaded yet. After that when we try to change something on null, the code will stop with an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:preventDefault() stops the form from reloading the page when we press submit. When it was missing, the page reloaded again and again, so our JS could not show the message and all the data was lost. Server must check the name again later because anyone can turn off JS or send fake data from browser, so we cannot trust only the browser check.
