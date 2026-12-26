# Lab 2 — Part D answers

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. In your form, why must a `<label>`'s `for` match its `<input>`'s `id`? What goes wrong if they don't match?

Your answer:Matching a `<label>`'s `for` attribute to its `<input>`'s `id` links the text label directly to that form field for both browsers and screen readers. If they do not match, clicking the label will not focus the input box, and assistive technologies will not announce what the field is asking for.

## Q2. You used both `<section>` and `<article>`. What is the difference? Why did the hackathon story become an `<article>`?

Your answer:A `<section>` groups related content that belongs together as part of a larger page, while an `<article>` represents a self-contained piece of content that still makes sense on its own if shared elsewhere. The hackathon story became an `<article>` because it is an independent news post that could stand alone in a feed or newsletter.


## Q3. What is the difference between `<th>` and `<td>`? Why should a table never be used to lay out a whole page?

Your answer: A `<th>` cell defines a header that labels a column or row, whereas a `<td>` cell holds the regular data inside the table. Tables should never be used for full-page layout because they mix presentation with structure, make pages hard to adapt for small screens, and confuse screen readers that expect tabular data.


