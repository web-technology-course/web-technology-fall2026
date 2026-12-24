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

Your answer: Inline elements do not accept width and height changes, so setting a width on an inline `<a>` tag does nothing. When we add `display: inline-block`, the element behaves like an inline element but also accepts width and height, so the width starts working.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer: `display: flex` always goes on the parent container. When we add it, all the children inside that parent immediately align in a row (or a column) and become flex items, making it easy to space and align them.
