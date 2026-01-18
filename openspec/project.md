# Project Context

## Purpose
The **Grammar Checker Wizard** (文法檢查精靈) is a lightweight, single-page web application designed to help users check and correct English grammar. It utilizes the Google Gemini API to analyze sentences and provide instant feedback, making advanced AI-powered grammar checking accessible without complex software installations.

## Tech Stack
- **Frontend**: HTML5, JavaScript (ES6+)
- **Framework**: Vue.js 3 (Composition API) via CDN
- **Styling**: Tailwind CSS via CDN
- **API**: Google Gemini API (Client-side `fetch`)
- **Font**: Inter (via Google Fonts)

## Project Conventions

### Code Style
- **Single File Component**: All logic, styling (via utilities), and markup reside in `index.html` for portability.
- **Vue Composition API**: Use `setup()`, `ref`, and `computed` for state management.
- **Tailwind Utilities**: Use Tailwind utility classes for all styling; avoid custom CSS unless necessary.
- **Language**: Logic in JavaScript; Comments and UI text in Traditional Chinese (zh-TW) or English.

### Architecture Patterns
- **Serverless/Client-Side**: The application calls external APIs directly from the browser. No backend server is required.
- **Reactive State**: driven by Vue 3 reactivity system.

### Testing Strategy
- **Manual Verification**: Test directly in the browser.
- **Flow**: Enter API Key -> Select Model -> Input Text -> Check Result.

### Git Workflow
- Main branch for production-ready code.
- Feature branches for new capabilities.
- Commit messages should be descriptive (e.g., "Add model selection dropdown").

## Service Domain Context
- **LLM Integration**: Understanding of prompt engineering for grammar correction ("You are a professional grammar checker...").
- **API Security**: API Keys are user-provided and ephemeral (not stored persistently).

## Important Constraints
- **CORS**: Interactions depend on the API provider allowing Cross-Origin Resource Sharing.
- **API Limits**: Subject to Google Gemini API rate limits and quotas.

## External Dependencies
- **Vue 3 CDN**: `unpkg.com/vue@3`
- **Tailwind CSS CDN**: `cdn.tailwindcss.com`
- **Google Fonts**: `fonts.googleapis.com`
- **Google Generative AI**: `generativelanguage.googleapis.com`
