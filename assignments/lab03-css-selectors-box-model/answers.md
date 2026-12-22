# Lab 3 — Part D answers

## Box-model numbers

Write ONE number after each colon (pixels, no "px"). Don't change anything else on the line.

A box has `width: 300px; padding: 20px; border: 5px solid; margin: 10px;`

- N1 how wide the box is, not counting margin, with the default box-sizing:
- N2 how wide the box is, not counting margin, with `box-sizing: border-box`:
- N3 how wide the content area is, with `box-sizing: border-box`:

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. In your page, `.note` and `#special` both set a colour for the second paragraph. Which colour does it show, and why?

Your answer:The second paragraph shows green colour because the #special selector has higher specificity than the .note class selector. An ID selector has more priority than a class selector in CSS, so the colour defined in #special overrides the colour defined in .note.

## Q2. What is the difference between `padding` and `margin`? Which one gets the card's background colour?

Your answer:Padding is the space inside an element, between its content and its border. Margin is the space outside the border, which creates distance between the element and other elements. Padding gets the card's background colour, while margin remains outside the card's background area.
