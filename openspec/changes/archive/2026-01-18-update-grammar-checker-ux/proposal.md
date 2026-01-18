# Proposal: Update Grammar Checker UX

## Summary
Update the Grammar Checker Wizard to enforce Traditional Chinese responses in the output and ensure the result display area is always visible.

## Motivation
User feedback indicated a preference for Traditional Chinese responses and a persistent "Check Opinion" display area.

## Proposed Changes
- **Prompt Engineering**: Modify the system/user prompt sent to Gemini to explicitly request Traditional Chinese (正體中文).
- **UI UX**: Remove conditional rendering (`v-if`) from the result container to make it always visible, possibly with a placeholder state.
