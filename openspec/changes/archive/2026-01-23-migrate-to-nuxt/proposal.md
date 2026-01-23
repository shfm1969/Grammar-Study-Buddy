# Change: Migrate to Nuxt Application

## Why
The current "Validation Wizard" is a single HTML file. While simple, it has limitations:
- **Security**: Logic and API calls are exposed in the client.
- **Scalability**: Adding more features (e.g., history, user accounts) is difficult in a single file.
- **Maintainability**: Vue code inside standard strings or script tags is harder to maintain than SFCs (Single File Components).

## What Changes
- Initialize a new Nuxt 3 project.
- Port the existing Vue 3 Composition API logic from `index.html` to `pages/index.vue`.
- Create Nuxt Server Routes (`server/api/...`) to proxy requests to the Google Gemini API.
- Remove the static `index.html` entry point.

## Impact
- **Affected specs**: `architecture`, `server-integration`
- **Affected code**: `index.html` (to be removed), `package.json` (new), `nuxt.config.ts` (new), `pages/`, `server/`
