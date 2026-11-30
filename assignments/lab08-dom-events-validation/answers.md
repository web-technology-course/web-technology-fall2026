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

Your answer:he script tag goes at the end of body because by that time the whole page is already loaded. So when JavaScript runs, the h1 and all other elements are already there to find.
If we move it into head, the browser will run the script before the body is loaded. Then document.querySelector("#title") will give back null because the title does not exist yet, and when we try to change its text, the code will stop with an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:
event.preventDefault() stops the browser from doing its normal form work, which is to reload the page and send the form. Because of this our JavaScript can stay on the same page and show the message like Welcome, Sara!
When it was missing, the page reloaded on every Join click, so our message disappeared at once. The server must check the name again later because anyone can turn off JavaScript or send a fake request directly, so we cannot trust only the browser check.
