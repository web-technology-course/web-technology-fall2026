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

Your answer:By default, <a> elements are inline elements, which means they only take up as much space as their text content and completely ignore custom width and height properties. Changing them to display: inline-block keeps them side-by-side on the same line while allowing you to set an explicit width just like a block element.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:display: flex goes on the parent element, turning it into a flex container. Once you add it, all of its direct children automatically become flex items and line up horizontally in a row by default, making them easy to align and space out.
