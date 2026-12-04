# RE-3 Create a new UI

## Summary
Add combined restyled React app with all three exercises

## What changed
- New `react-assignment-combined` CRA app: header, tab navigation, theme CSS, and ported Fibonacci, TodoMemo and TodoFilter components.
- Root `.gitignore` (node_modules, build) and README section.
- Original three apps untouched.

## Decisions
- Fibonacci is iterative (same values as the original, fib(n<=0)=1), input is `type=number` clamped to 0..1000, so large input can't overflow the stack.
- Todo items get stable ids as list keys; filter view uses a cancelled-flag on fetch and shows an error message on failure.
- Tabs are plain state (no router).

## How each criterion is met
- New UI with all three exercises: `renders header and all three exercise tabs`.
- Fibonacci behaviour: `Fibonacci: entering a number shows the result and Reset returns to 0`, `...large input does not overflow the stack`.
- Todo add: `Todo: adding an item shows it in the list and clears the input`.
- Filter: `TodoFilter: completed and incomplete buttons show only matching items` (fetch mocked).

## How to verify
`cd react-assignment-combined && npm install && npm test`, then `npm start`.

## Tests
`CI=true npx react-scripts test --watchAll=false`: 5 passed. ESLint (react-app config) clean. Existing apps' tests not run (untouched).

## Docs updated
Root README.

## Open questions
None.
