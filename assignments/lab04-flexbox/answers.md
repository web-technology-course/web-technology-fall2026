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

Your answer:By default, an <a> tag is an inline element, and normal inline elements ignore explicit width values. When I set display: inline-block, the links stay in line with each other while also allowing custom width and spacing to work properly.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:
display: flex goes on the parent container, not directly on the child elements. Once it is added to the parent, the direct children become flex items and arrange along the flex axis (in a row by default) so you can align and space them easily.
