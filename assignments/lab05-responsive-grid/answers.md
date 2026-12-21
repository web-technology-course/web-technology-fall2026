# Lab 5 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 `@media (max-width: 600px)` applies when the screen is 600px or (wider / narrower):
- W2 Without the viewport tag, a phone pretends its screen is (wide / narrow):

## Numbers

Write ONE number after each colon (no "px"). Don't change anything else on the line.

Use the CSS you wrote in Part B for N1 and N2.

- N1 The screen is exactly 600px wide. How many columns does `.cards` have:
- N2 The screen is 601px wide. How many columns does `.cards` have:
- N3 A grid is 520px wide, with `gap: 20px` and `grid-template-columns: 2fr 1fr 1fr`. How wide is the first column, in pixels:

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Your `@media` block sits below the normal `.cards` rule. On a small screen, why does the rule inside `@media` win? What would go wrong if you moved the whole `@media` block to the top of the file?

Your answer:A media query does not add extra CSS specificity, so when two rules share the same selector, the rule written lower in the stylesheet wins through source order. If you moved the `@media` block to the top of the file, the normal `.cards` rule below it would override it and keep three columns even on a small screen.



## Q2. Before Part C, the cards stacked when you dragged the window narrow, but not in phone mode. What does the viewport tag tell the phone, and why did that fix it?

Your answer:The viewport meta tag tells the mobile browser to set the layout width equal to the device's actual screen width instead of pretending it is a wide desktop screen zoomed out. Because the browser now sees the true narrow width, the `max-width: 600px` media query matches and stacks the cards into one column.

