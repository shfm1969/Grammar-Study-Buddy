# Design: Nuxt Architecture & Server Routes

## Architecture Transition
- **From**: Static HTML + CDN Vue/Tailwind.
- **To**: Nuxt 3 Framework (Node.js runtime for dev/server).

## Component Structure
- `app.vue` or `layouts/default.vue`: Main layout container.
- `pages/index.vue`: The main grammar checker UI. Will basically contain the template and script from the `index.html`.

## Server Routes Strategy
We will create two main server endpoints to encapsulate the Gemini API interactions.

### 1. `GET /api/models`
- **Purpose**: List available Gemini models.
- **Input**: `apiKey` (provided via headers or query - initially passed from client as user inputs it).
- **Processing**: Calls `https://generativelanguage.googleapis.com/v1beta/models`.
- **Output**: JSON list of models.

### 2. `POST /api/check`
- **Purpose**: Perform the grammar check.
- **Input**:
  - `apiKey`: The user's API key.
  - `model`: Selected model name.
  - `text`: The text to check.
- **Processing**: Constructs the prompt and calls `generateContent` endpoint of Gemini.
- **Output**: The corrected text/feedback.

## State Management
- Continue using Vue `ref` and `computed` within `pages/index.vue`.
- Data fetching will switch from native `fetch` to Nuxt's `useFetch` or `$fetch`.

## Styling
- Install Tailwind CSS module for Nuxt (`@nuxtjs/tailwindcss`) instead of using CDN.
