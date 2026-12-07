# DoTell AI

A creator-focused web studio for turning long-form videos into short, engaging clips.

## Current foundation
- Responsive dark studio UI
- Local video selection, drag-and-drop, and browser preview
- Aspect-ratio presets (9:16, 16:9, 1:1)
- Clip start/end selection and in-browser preview
- Product roadmap dialog and clear local-processing privacy note

## Important status
This repository currently contains the front-end foundation. AI transcription, automatic moment detection, face tracking, cloud uploads, and server-side rendering are **not connected yet**. Do not treat the export button as a completed renderer.

## Run locally
Open `index.html` in a modern browser, or serve the repository with any static web server.

## Deploy
This is a static site and can be deployed to Cloudflare Pages or GitHub Pages with the repository root as the build output directory. No build command is required.

## Planned hybrid architecture
- Browser: preview, clip selection, caption styling, and editing controls
- Cloud API: authenticated upload, transcription, moment ranking, and render jobs
- Object storage: temporary source and rendered media with expiry policies
- Secrets: provider API keys stored only as server-side environment variables

Never place AI provider keys in browser JavaScript or commit secrets to Git.
