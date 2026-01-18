# Design: Grammar Checker Wizard

## Architecture
- **Type**: Single Page Application (SPA) embedded in a single HTML file.
- **Framework**: Vue 3 (Composition API preferred) via CDN.
- **Styling**: Tailwind CSS via CDN script.
- **API Interaction**: Direct client-side `fetch` calls to Gemini API (or OpenRouter if specified, assuming generic Gemini endpoint for now, but user mentioned OpenRouter in context. Will design for OpenRouter/Gemini compatibility).

## User Flow
1. User enters API Key.
2. App fetches available Gemini models.
3. User selects a model.
4. User enters sentence.
5. User clicks "Check Grammar".
6. App sends prompt to selected model.
7. App displays response.

## Data Model
```typescript
interface AppState {
  apiKey: string;
  models: string[];
  selectedModel: string;
  inputText: string;
  checkResult: string;
  isLoading: boolean;
}
```

## Prompt Engineering
- System Prompt: "You are a professional grammar checker. Analyze the following sentence and provide corrections and explanations."
- User Prompt: [User Input Sentence]
