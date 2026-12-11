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

Your answer: <script> tag body ke end mein is liye hota hai kyunke browser HTML ko top to bottom read karta hai. Jab JavaScript execute hoti hai, tab tak HTML elements load ho chuke hote hain. Agar script ko <head> mein move kar dein, to document.querySelector("#title") null return karega, aur us element ko change karne wali next line error de sakti hai.

## Q2. What does `event.preventDefault()` do in your form code, and what went wrong when it was missing? Why must the server check the name again later?

Your answer: event.preventDefault() form ka default submit action rokta hai, jis se page reload nahi hota aur JavaScript validation ka result show kar sakti hai. Jab ye missing tha, form submit hone par page reload ho jata tha aur message properly display nahi reh pata tha. Server ko bhi name dobara check karna chahiye kyunke browser-side validation bypass ki ja sakti hai.
