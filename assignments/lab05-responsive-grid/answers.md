
# Lab 5 — Part D answers

## One-word answers

- W1 `@media (max-width: 600px)` applies when the screen is 600px or narrower: narrower
- W2 Without the viewport tag, a phone pretends its screen is: wide

## Numbers

- N1 The screen is exactly 600px wide. How many columns does `.cards` have: 1
- N2 The screen is 601px wide. How many columns does `.cards` have: 3
- N3 A grid is 520px wide, with `gap: 20px` and `grid-template-columns: 2fr 1fr 1fr`. How wide is the first column, in pixels: 240

## Explain it

## Q1. Your `@media` block sits below the normal `.cards` rule. On a small screen, why does the rule inside `@media` win? What would go wrong if you moved the whole `@media` block to the top of the file?

Your answer:

The media query is written below the normal CSS rule, so it overrides the earlier rule when the screen width is 600px or less. If we move the media query to the top, the normal rule written later may override it because both rules have the same specificity.

## Q2. Before Part C, the cards stacked when you dragged the window narrow, but not in phone mode. What does the viewport tag tell the phone, and why did that fix it?

Your answer:

The viewport tag tells the phone to use the actual width of its device screen. Without this tag, the phone uses a wider virtual layout, so the media query may not work correctly. The viewport tag fixes this problem and makes the website responsive on mobile devices.
