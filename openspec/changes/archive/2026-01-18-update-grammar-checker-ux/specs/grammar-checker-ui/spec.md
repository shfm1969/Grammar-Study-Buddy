## MODIFIED Requirements

### Requirement: Grammar Checking
The system SHALL check the grammar of the input sentence and provide corrections in Traditional Chinese.

#### Scenario: Check Sentence
- **Given** the user has selected a model and entered a sentence "He go to school yesterday"
- **When** the user clicks "Check Grammar"
- **Then** the application should display feedback in Traditional Chinese correcting it to "He went to school yesterday"

## ADDED Requirements

### Requirement: Result Display State
The system SHALL ensure the result display area is always visible to the user.

#### Scenario: Persistent Display
- **Given** the application is loaded
- **When** no result has been generated yet
- **Then** the result display area should be visible (e.g., with a placeholder)
