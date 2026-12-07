# DoTell AI

A creator-focused web studio for turning long-form videos into short, engaging clips.

## Current features
- Responsive creator studio UI
- Local video upload, drag-and-drop, and browser preview
- Aspect-ratio presets (9:16, 16:9, 1:1)
- Clip start/end selection and in-browser preview
- Cloudflare Workers AI Whisper transcription endpoint
- Audio upload, optional language hint, transcript display, and WebVTT download

## Deploy and configure
The project is deployed as a Cloudflare Pages site connected to this GitHub repository. The `wrangler.jsonc` file declares the Workers AI binding named `AI`.

After the GitHub deployment completes, open Cloudflare Dashboard → Workers & Pages → dotell-ai → Settings → Functions → Bindings. Confirm that a Workers AI binding named `AI` is present in Production (and Preview if desired). If it is missing, add **Workers AI**, set the variable name to `AI`, save, and redeploy.

## Use transcription
1. Open the deployed app.
2. Choose an audio-only file (MP3, WAV, M4A, OGG, AAC, FLAC, or WEBM), up to 20 MB.
3. Optionally choose a language, or leave Auto detect.
4. Press **Transcribe audio**.
5. Copy the transcript or download the WebVTT captions.

The current step accepts an audio track separately. Extracting audio directly from a video, chunking long recordings, automatic clip ranking, and video rendering are not implemented yet.

## AI model and cost
Uses Cloudflare Workers AI model `@cf/openai/whisper-large-v3-turbo`. Cloudflare's published price at the time this version was prepared is about **$0.00051 per audio minute**; check Cloudflare's current pricing before regular use. Inference may incur charges.

## Security and limits
- Provider inference is server-side; no API key is exposed in browser JavaScript.
- Audio is submitted only when the user presses Transcribe.
- Current request limit: 20 MB.
- Add abuse protection (for example Turnstile and rate limiting) before opening the transcription endpoint to an unrestricted public audience.
- Do not commit API keys or credentials to this repository.

## Local preview
Open `index.html` for static UI preview. To test the AI endpoint locally, use Cloudflare Pages Functions tooling with a Workers AI binding; static file opening alone cannot run the server function.
