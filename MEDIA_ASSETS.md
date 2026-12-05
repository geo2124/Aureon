# AUREON video handoff

Drop exported MP4 files into these exact paths. The site already references them:

| Public URL | Repository path | Purpose |
| --- | --- | --- |
| `/media/aureon-birth.mp4` | `public/media/aureon-birth.mp4` | Home cinematic hero; autoplay, muted, inline, loop |
| `/media/demo-basketball.mp4` | `public/media/demo-basketball.mp4` | Basketball tactical breakdown |
| `/media/demo-football.mp4` | `public/media/demo-football.mp4` | Football / soccer heatmap demo |
| `/media/demo-podcast.mp4` | `public/media/demo-podcast.mp4` | Aureon podcast co-host |

Use web-compatible H.264 MP4 with fast-start encoding. Until videos are provided, uploaded Aureon imagery and tactical concept previews render gracefully. No MP4s were supplied with the brief.

## Mock services

- `src/services/aureonAgent.ts`: async text stream, receives the complete in-memory UIMessage history. Replace with a secure server-side Gemini adapter; do not embed keys in browser code.
- `src/services/voiceEngine.ts`: simulated listening and speaking states only; does not record or play audio. Replace with Gemini Live / TTS on integration.
- `src/services/videoAnalytics.ts`: typed short-video adapter, duration validation (maximum 15 seconds), staged processing, and mock metadata. No clip is uploaded and no actual computer vision is performed.

Chat is a single conversation that disappears on refresh. Inquiries are frontend-only previews; nothing is sent. The site intentionally has no backend, database, login, or real model calls.

Uploaded brand images are served from committed `.asset.json` pointers under `src/assets/`. The uploaded `transparent.jpg` has an embedded checkerboard, not actual transparency, and is intentionally not used.
