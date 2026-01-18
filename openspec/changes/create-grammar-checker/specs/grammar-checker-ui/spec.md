## ADDED Requirements

### Requirement: User provides API Credential
The system SHALL provide a mechanism for the user to input their API credentials.

#### Scenario: Input API Key
- **Given** the user opens the application
- **When** the user enters a valid API Key
- **Then** the application should enable model selection

### Requirement: Model Selection
The system SHALL list available models compatible with the provided API key.

#### Scenario: List Models
- **Given** the user has entered an API Key
- **When** the application queries the API provider
- **Then** available Gemini models should be listed in a dropdown

### Requirement: Grammar Checking
The system SHALL check the grammar of the input sentence and provide corrections.

#### Scenario: Check Sentence
- **Given** the user has selected a model and entered a sentence "He go to school yesterday"
- **When** the user clicks "Check Grammar"
- **Then** the application should display feedback correcting it to "He went to school yesterday"
