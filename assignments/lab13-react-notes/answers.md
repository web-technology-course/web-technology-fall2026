
# Lab 13 — Part D answers

## One-word answers

- W1 In `const [count, setCount] = useState(0);` which name is the function that changes the value (count / setCount): setCount
- W2 In JSX, which do you write to give an element a CSS class (class / className): className
- W3 With the empty `[]` at the end, how often does `useEffect` run (once / always): once
- W4 Which HTTP status code does the notes API send back when a note is added successfully (a number): 201

## Explain it

## Q1. You clicked Like on one note and only that note's number went up. Why didn't the other notes change too?

Your answer:

Each Note component has its own state variable called `likes`. When I click the Like button, only the state of that particular Note component changes.

## Q2. Before your fix in Part C, "Fetching notes..." printed again and again. Why did that happen, and what did adding `[]` change?

Your answer:

The useEffect function was running after every render because it did not have a dependency array. Adding an empty array `[]` makes the effect run only once after the first render.
