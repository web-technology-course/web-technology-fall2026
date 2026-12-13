
# Lab 8 — Part D answers

## One-word answers

- W1 The page has two `.tip` paragraphs. How many elements does `document.querySelector(".tip")` give back (a number): 1
- W2 What does `querySelector` give back when nothing matches (one word): null
- W3 A counter starts at 0 and each click runs `count = count + 2`. What does the page show after 4 clicks (a number): 8
- W4 Which property holds what the user typed into an input box (value / textContent): value

## Explain it

## Q1. Why does the `<script>` tag go at the end of `<body>`? If it were moved into `<head>`, what would `document.querySelector("#title")` give back, and what would happen next?

Your answer:

The script tag is placed at the end of the body so that HTML elements are loaded before JavaScript runs. If it were moved into the head, the title element might not exist yet, so `document.querySelector("#title")` could return null. Trying to change the text of null would cause an error.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer:

`event.preventDefault()` stops the form from submitting in its default way and prevents the page from reloading. Without it, the page would reload before the message could be displayed properly. The server must check the name again because users can bypass browser-side validation and send invalid data directly.
