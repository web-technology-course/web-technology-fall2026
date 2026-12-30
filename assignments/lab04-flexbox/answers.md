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

Links are <a> elements which are inline and therefore the width and height do not apply. By using display:inline-block the links will sit next to each other on one line but still allow the link to have a width, height and margin applied as if it were a block element.

## Q2. Does `display: flex` go on the parent or on the children? What happens to the children when you add it?

Your answer:

The display: flex is put onto the parent which becomes the flex container. The children of this now become flex items and will line up in a row at the start of the container. They also stretch to fit the height of the container unless they have a defined height. If there isn’t enough room then they will shrink.