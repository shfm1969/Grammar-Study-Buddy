# Tasks: Migrate to Nuxt

## 1. Project Initialization
- [x] Initialize Nuxt project structure (removing old `index.html` eventually or moving it to backup).
- [x] Install dependencies: `nuxt`, `vue`, `@nuxtjs/tailwindcss`.
- [x] Configure `nuxt.config.ts` (enable Tailwind, tools).

## 2. Frontend Migration
- [x] Create `pages/index.vue`.
- [x] Migrate HTML template from `index.html` to `pages/index.vue`.
- [x] Migrate Vue `setup()` logic to `<script setup>` in `pages/index.vue`.
- [x] Verify UI looks identical to original.

## 3. Server Route Implementation
- [x] Create `server/api/models.get.ts` to handle model listing.
- [x] Create `server/api/check.post.ts` to handle grammar checking.
- [x] Update frontend to call local `/api/models` instead of Google directly.
- [x] Update frontend to call local `/api/check` instead of Google directly.

## 4. Verification & Cleanup
- [x] Verify `apiKey` handling works through the proxy.
- [x] Verify error handling (Google API errors -> Server Route -> Frontend).
- [x] Remove `index.html` and related CDN links.
