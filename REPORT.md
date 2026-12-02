# Lab Report: Exploratory and White Box Testing

## Step 1: Exploratory Testing


**Charter:** Explore the counter app through its UI only, to investigate whether Increment, Decrement and Reset behave correctly alone and in combination, including negative values, many repeated clicks and a page reload.

| Action | Expected Result | Actual Result | Pass or Fail |
| --- | --- | --- | --- |
| Select Increment once | Count: 1 | Count: 1 | Pass |
| Select Decrement once from 0 | Count: -1 | Count: -1 | Pass |
| Decrement to a total of -3 (two more clicks) | Count: -3 | Count: -3 | Pass |
| Reset from a negative count | Count: 0 | Count: 0 | Pass |
| Reset when already 0 | Count: 0 | Count: 0 | Pass |
| Click Increment 20 times | Count: 20 | Count: 20 | Pass |
| Double-click Increment (from 20) | Count: 22 | Count: 22 | Pass |
| Reload the page with a non-zero count | Count: 0 (no persistence expected) | Count: 0 | Pass |

## Step 2: Source Code Examination (`App.tsx`)

- Starting value: `useState(0)`, so `count` starts at `0`.
- Statements that change `count`:
  - `setCount(count + 1)` runs when Increment is clicked.
  - `setCount(count - 1)` runs when Decrement is clicked.
  - `setCount(0)` runs when Reset is clicked.
- Branches and loops: there are none. There is no `if`, ternary, `&&`/`||`, `switch`, `for` or `while`. Each handler is a single straight-line statement.
- Branch coverage does not apply because there are no decision points. Loop coverage does not apply because there are no loops.

## Steps 3 to 6: Tests

See `counter-app/src/App.test.tsx`. Tests are in a `describe` block and cover the starting state, Increment, Decrement, Reset (after changing the count to 2), and a multi-step sequence that continues after Reset.

## Step 7: Test Run

Run `npm test` in `counter-app`.


## Step 8: Coverage (`npm test -- --coverage`)

| Coverage Type | Percentage |
| --- | --- |
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |


- Executed: the component render, and all three click handlers (Increment, Decrement, Reset).
- Untested statements: none.
- Branches: Istanbul counts only decision points. This component has none, so it reports 100% (0 of 0 branches) rather than a real measurement.
- Coverage shows that every line ran. It does not prove correctness. It would not catch a wrong expected value, missing behavior such as a maximum or minimum count, or visual and accessibility problems. The assertions are what check correctness.

## Step 9: Comparison

- Idea from exploratory testing: check negative numbers by decrementing below zero, and check that Reset works from a negative count. This was a scripted session, so it was not a discovery made by a person exploring the UI.
- Idea from reading the source: the three `setCount` calls are the only statements that change state, so one test per handler gives full statement coverage. Reset ignores the current value, so it must be tested from a non-zero value.
- How the code changed testing: I moved from trying random click combinations to a small, targeted set of tests and knew when I had enough, because there are no branches or loops.
- Limitation of exploratory testing: it is manual and unrepeatable, and it can miss paths because I can't see the code.
- Limitation of white box testing: it only tests what the code does, so it can't find missing features or requirements, and a high coverage number can give false confidence.
