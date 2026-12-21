# Lab 4 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 By default, `justify-content` works along which axis (main / cross):main
- W2 By default, `align-items` works along which axis (main / cross):cross
- W3 With `flex-direction: column`, `justify-content` moves items in which direction (horizontal / vertical):vertical
- W4 By default, is an `<a>` element block or inline (block / inline):inline

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Setting `width` on the menu links did nothing until you added `display: inline-block`. Why?

Your answer:
An `<a>` is inline by default, and width/height do not apply to inline elements. `display: inline-block` keeps the link on the same line but makes it behave like a block box, so the width takes effect.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:
`display: flex` goes on the parent, not the children. When you add it, the children become flex items placed in a row along the main axis, and you can then control them with justify-content, align-items and gap.
