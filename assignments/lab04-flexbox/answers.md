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

Your answer:An anchor tag is inline by default, so its width does not work like a block element. When we add display: inline-block, we can set its width and height. This makes the menu links easier to arrange.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:We apply display: flex on the parent element. When we add it, the child elements are arranged in a row by default instead of appearing one below another. We can also use Flexbox properties to control their alignment and spacing.
