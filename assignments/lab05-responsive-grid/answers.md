# Lab 5 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 `@media (max-width: 600px)` applies when the screen is 600px or (wider / narrower): narrower
- W2 Without the viewport tag, a phone pretends its screen is (wide / narrow): wide

## Numbers

Write ONE number after each colon (no "px"). Don't change anything else on the line.

Use the CSS you wrote in Part B for N1 and N2.

- N1 The screen is exactly 600px wide. How many columns does `.cards` have:1
- N2 The screen is 601px wide. How many columns does `.cards` have:3
- N3 A grid is 520px wide, with `gap: 20px` and `grid-template-columns: 2fr 1fr 1fr`. How wide is the first column, in pixels:240

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Your `@media` block sits below the normal `.cards` rule. On a small screen, why does the rule inside `@media` win? What would go wrong if you moved the whole `@media` block to the top of the file?

Your answer: Both the normal .cards rule and the one inside @media have the exact same selector and specificity, so CSS follows the cascade and applies whichever rule appears lower in the file. If you moved the @media block to the top, the normal .cards rule below it would override it even on small screens, keeping the cards stuck in three columns instead of stacking into one.

## Q2. Before Part C, the cards stacked when you dragged the window narrow, but not in phone mode. What does the viewport tag tell the phone, and why did that fix it?

Your answer:The viewport meta tag tells the mobile browser to set the page width equal to the phone's actual screen width at a 1:1 scale instead of pretending to be a wide desktop screen zoomed out. Because the phone now reports its real narrow width (under 600px), the @media (max-width: 600px) rule finally triggers and stacks the cards properly.
