# Lab 4 — Part D answers

## One-word answers

Write ONE word after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 By default, `justify-content` works along which axis (main / cross):cross
- W2 By default, `align-items` works along which axis (main / cross):main
- W3 With `flex-direction: column`, `justify-content` moves items in which direction (horizontal / vertical):vertical
- W4 By default, is an `<a>` element block or inline (block / inline):inline

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. Setting `width` on the menu links did nothing until you added `display: inline-block`. Why?

Your answer:
Menu links are `inline` by default, and inline elements do not listen to width and height, they only take as much space as their text needs. When we added `display: inline-block`, the links started behaving like a box, so now width, height, padding and margin all work on them, but they still stay in one line like text.
## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:`display: flex` goes on the parent, not on the children, because it tells the parent how to arrange its children. When we add it, the children stop stacking on top of each other and line up in a row, and we can control their spacing and alignment with the parent.
