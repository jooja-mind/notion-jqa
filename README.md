# notion-jqa

A very simple example project that uses:
- https://github.com/jooja-mind/jooja-auth-hub-client

What it does:
- gets a Notion access token from JQA
- calls the Notion API `GET /v1/users/me`
- prints your user identity

## Install

```bash
cd ~/node/jqa_examples/notion-jqa
npm install
cp .env.example .env
```

Fill in `.env` with:
- `JQA_UUID`
- `JQA_SECRET`
- `JQA_PROVIDER=notion`
- `JQA_BASE_URL=https://jooja-auth.leverton.dev`

## Run

```bash
npm run me
```

## What is inside

This project is intentionally as simple as possible:
- one file: `src/index.js`
- token retrieval via `getAccessTokenFromEnv()`
- a plain `fetch` call to the Notion API

## Related JQA examples

- Google Drive: https://github.com/jooja-mind/google-drive
- Apple Music: https://github.com/jooja-mind/apple-music-jqa
- LinkedIn: https://github.com/jooja-mind/linkedin-jqa
