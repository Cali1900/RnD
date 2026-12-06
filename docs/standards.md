# Coding standards

Short and checkable. `/build-task` follows these; `/review` checks against them. Change them by PR.

## Code
- Plain Node.js (CommonJS), no new dependencies without a lead's approval.
- Money in dollars rounded to the nearest cent at the end of a calculation, never in the middle.
- Name things with the words in `GLOSSARY.md` (`weeksPayable`, not `remainingWeeks`).
- One module per business area (`src/td/`), with a small public interface; tests plug in there.
- Named constants for rules (`MAX_TD_WEEKS = 104`), never bare numbers.
- Throw a clear error for unknown or missing input; never guess a value.

## Tests
- One behavior per test, named with its case ID when it comes from an approved case.
- Test through public functions or the API, never private helpers.
- Made-up data only.

## Pull requests
- One task per PR, titled with its Jira key, under about 300 changed lines.
- No `TODO`, stub, placeholder or commented-out code.
