# Lab 4 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 By default, `justify-content` works along which axis (main / cross):
- W2 By default, `align-items` works along which axis (main / cross):
- W3 With `flex-direction: column`, `justify-content` moves items in which direction (horizontal / vertical):
- W4 By default, is an `<a>` element block or inline (block / inline):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Setting `width` on the menu links did nothing until you added `display: inline-block`. Why?

Your answer:By default, `<a>` tags are inline elements, and browsers ignore `width` and `height` properties on inline elements. Changing them to `display: inline-block` keeps them sitting side by side on the same line while allowing `width` to take effect.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:if put `display: flex` on the parent container, not on the individual children. Once applied, the direct children automatically become flex items and line up in a horizontal row along the main axis by default.
