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

Your answer:The media query is written below the normal .cards rule, so its CSS is applied later when the screen is 600px or narrower. Both rules have the same selector, so the later rule wins. If I move the media query to the top, the normal CSS rule below it may override the media query.

## Q2. Before Part C, the cards stacked when you dragged the window narrow, but not in phone mode. What does the viewport tag tell the phone, and why did that fix it?

Your answer:**Your answer:**

The viewport tag tells the phone to use the actual width of its screen instead of pretending to have a wider desktop screen. Before adding this tag, the media query did not work correctly in phone mode. After adding it, the phone uses its real screen width, so the cards stack properly.
