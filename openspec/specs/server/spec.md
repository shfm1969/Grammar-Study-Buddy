# server Specification

## Purpose
TBD - created by archiving change migrate-to-nuxt. Update Purpose after archive.
## Requirements
### Requirement: API Proxying
The application MUST use server-side routes to proxy requests to the Google Gemini API, avoiding direct client-side calls.

#### Scenario: List Models via Server
- **Given** the user enters an API Key
- **When** the frontend needs to fetch models
- **Then** it should make a GET request to `/api/models`
- **And** the server route should forward the request to Google's API
- **And** return the filtered list of Gemini models to the frontend

#### Scenario: Check Grammar via Server
- **Given** the user submits text for checking
- **When** the frontend requests a check
- **Then** it should make a POST request to `/api/check`
- **And** the payload should include `apiKey`, `model`, and `text`
- **And** the server route should construct the prompt AND call Google's API
- **And** return the generated content to the frontend

