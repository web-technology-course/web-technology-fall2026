# Lab 4 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 By default, `justify-content` works along which axis (main / cross): main
- W2 By default, `align-items` works along which axis (main / cross): cross
- W3 With `flex-direction: column`, `justify-content` moves items in which direction (horizontal / vertical): vertical
- W4 By default, is an `<a>` element block or inline (block / inline): inline

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Setting `width` on the menu links did nothing until you added `display: inline-block`. Why?

Your answer: Menu links are `<a>` tags, which are inline elements by default, and browsers ignore `width` and `height` properties on inline elements. When you change them to `display: inline-block`, they still stay in the same line like inline elements, but now the browser respects custom `width` values.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer: `display: flex` goes on the parent container, not on the children. When you add it, all direct children become flex items and automatically line up side by side in a row by default instead of stacking vertically.