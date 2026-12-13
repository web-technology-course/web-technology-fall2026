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

Your answer:

An anchor element is inline by default, so its width does not apply like it does to block elements. When we use inline-block, we can set its width and height while it still stays in line with other elements.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:

The display flex property is applied to the parent element, not directly to its children. When we apply it, the children become flex items and are arranged in a row by default.