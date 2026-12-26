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

Your answer: Each rendered `Note` component has its own separate `likes` state created by `useState(0)` inside that component. When you click Like on one note, `setLikes(likes + 1)` only updates that single component instance's state, so the other `Note` components keep their own independent counts.

## Q2. Before your fix in Part C, "Fetching notes..." printed again and again. Why did that happen, and what did adding `[]` change?

Your answer: Without the second argument, `useEffect` runs after every render, and calling `setNotes(data)` inside it triggered a new render, which ran the effect again in an endless loop. Adding the empty dependency array `[]` tells React that the effect does not depend on any changing state or props, so it runs only once after the initial render.