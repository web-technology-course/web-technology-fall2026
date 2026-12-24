# Lab 13 — Part D answers

## One-word answers

Write ONE word or number after each colon, from the choices in brackets. Don't change anything else on the line.

- W1 In `const [count, setCount] = useState(0);` which name is the function that changes the value (count / setCount): setCount
- W2 In JSX, which do you write to give an element a CSS class (class / className): className
- W3 With the empty `[]` at the end, how often does `useEffect` run (once / always): once
- W4 Which HTTP status code does the notes API send back when a note is added successfully (a number): 201

## Explain it

Write at least 2 full sentences under each "Your answer:" line, in your own
words. Don't delete or change the question lines.

## Q1. You clicked Like on one note and only that note's number went up. Why didn't the other notes change too?

Your answer:- Every Note has its own state.
Each note keeps its own Like count.
 Changing one note does not change other notes.

## Q2. Before your fix in Part C, "Fetching notes..." printed again and again. Why did that happen, and what did adding `[]` change?

Your answer:- useEffect was running after every render.
 Updating notes caused another render.
 Adding [] makes it run only once after the first render.
