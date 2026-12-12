# Lab 3 — Part D answers

## Box-model numbers

Write ONE number after each colon (pixels, no "px"). Don't change anything else on the line.

A box has `width: 300px; padding: 20px; border: 5px solid; margin: 10px;`

- N1 how wide the box is, not counting margin, with the default box-sizing:
- N2 how wide the box is, not counting margin, with `box-sizing: border-box`:
- N3 how wide the content area is, with `box-sizing: border-box`:

## Explain it

in only 2 lines
N1: In default content-box, padding and borders are added to the content width. Therefore, 300 + 40 + 10 = 350px.

N2: In border-box, padding and borders are included within the specified width. Therefore, the total width remains 300px.

N3: The content area is calculated by subtracting padding and borders from the total width. Therefore, 300 − 40 − 10 = 250px.

## Q1. In your page, `.note` and `#special` both set a colour for the second paragraph. Which colour does it show, and why?

Your answer:The second paragraph shows the colour defined in #special because an ID selector has higher specificity than a class selector. Therefore, #special overrides .note.b

## Q2. What is the difference between `padding` and `margin`? Which one gets the card's background colour?

Your answer:Padding is the space inside an element's border, while margin is the space outside the border. Padding gets the card's background colour, but margin remains transparent and shows the page background..
