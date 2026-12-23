# Lab 13 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 In `const [count, setCount] = useState(0);` which name is the function that changes the value (count / setCount):
- W2 In JSX, which do you write to give an element a CSS class (class / className):
- W3 With the empty `[]` at the end, how often does `useEffect` run (once / always):
- W4 Which HTTP status code does the notes API send back when a note is added successfully (a number):

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. You clicked Like on one note and only that note's number went up. Why didn't the other notes change too?

Your answer:Each note has its own state variable called likes, which starts at 0. React manages the state separately for every Note component, so clicking the Like button updates only that particular note.

## Q2. Before your fix in Part C, "Fetching notes..." printed again and again. Why did that happen, and what did adding `[]` change?

Your answer:Before the fix, useEffect ran after every render because it did not have a dependency array. Updating the notes state caused another render, which triggered the effect and fetched the notes again. Adding an empty dependency array [] made the effect run only once after the initial render.
