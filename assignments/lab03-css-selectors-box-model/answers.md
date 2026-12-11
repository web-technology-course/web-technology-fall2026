# Lab 3 — Part D answers

## Box-model numbers

Write ONE number after each colon (pixels, no "px"). Don't change anything else on the line.

A box has `width: 300px; padding: 20px; border: 5px solid; margin: 10px;`

- N1 how wide the box is, not counting margin, with the default box-sizing: 350
- N2 how wide the box is, not counting margin, with box-sizing: border-box: 300
- N3 how wide the content area is, with box-sizing: border-box: 250
## Explain it

- N1 how wide the box is, not counting margin, with the default box-sizing: 350
- N2 how wide the box is, not counting margin, with box-sizing: border-box: 300
- N3 how wide the content area is, with box-sizing: border-box: 250
## Q1. In your page, `.note` and `#special` both set a colour for the second paragraph. Which colour does it show, and why?

- .note is a class selector applied to both paragraphs.
- #special is an ID selector applied only to the second paragraph.
- An ID selector has higher specificity than a class selector.
- Therefore, the second paragraph displays the colour defined in #special.

## Q2. What is the difference between `padding` and `margin`? Which one gets the card's background colour?

- Padding is the space inside the border, around the content.
- Margin is the space outside the border.
- The card's background colour covers its content and padding, not its margin.