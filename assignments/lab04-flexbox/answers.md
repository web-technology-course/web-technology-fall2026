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

Your answer:An anchor (<a>) element uses display: inline by default, and browsers ignore custom width and height values on inline elements. Changing it to display: inline-block lets the link stay on the same line while accepting a fixed width.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:You apply display: flex to the parent container rather than directly on the child elements. Once added, all direct children become flex items and line up side by side in a horizontal row by default.
EOF
