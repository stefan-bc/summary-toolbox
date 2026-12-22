# Summary Toolbox

Chrome extension for grabbing YouTube video transcripts — searchable preview, clickable timestamps, copy to clipboard, download as TXT / SRT. Open the popup on any other web page and it switches to a one-click **Summarise** action that runs the page's main text through your own AI key.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/video-dark.webp">
  <img src="screenshots/video-light.webp" alt="The popup beside a video, with a six-point summary. A timestamp in the summary has been clicked and the video has jumped to that moment.">
</picture>

## Screenshots

**Ask about any web page.** The answer comes first, then the summary.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/page-dark.webp">
  <img src="screenshots/page-light.webp" alt="The popup on an article. The question is whether this works on a balcony, with an answer and five bullet points below it.">
</picture>

**Search the transcript.** Click a timestamp to jump there.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/search-dark.webp">
  <img src="screenshots/search-light.webp" alt="The transcript filtered to the lines that contain the word water, with each match highlighted.">
</picture>

The video, article and summaries shown are made up.

## Features

- **Preview pane** — segmented view of every caption line.
- **Clickable timestamps** — tap any `[mm:ss]` chip to jump the video to that point.
- **Search** — filter segments as you type; matches are highlighted inline.
- **Include timestamps** toggle — prefix copied/downloaded text with `[mm:ss]`.
- **Strip non-speech markers** toggle — removes `[Music]`, `[Applause]`, etc.
- **Copy** to clipboard, or **download** as TXT or SRT.
- **AI summary (BYOK)** — generate a 5–7 bullet summary of a YouTube transcript *or* the active web page, via DeepSeek, OpenAI, Anthropic Claude, Mistral, OpenRouter, Groq, Google Gemini, or your own OpenAI-compatible server (e.g. FreeLLMAPI). Then **Copy**, **Save to Obsidian**, or **Save to Notion**.
- **Auto** tick — opt-in (off by default). When set, opening the popup runs Summarise straight away instead of waiting for a click. Skipped if a cached summary is already showing, or if no API key is set.
- **Dark mode** — follows the OS preference automatically.
- Preferences and API credentials persist between opens (locally, never synced).

## Install

1. Open `chrome://extensions`.
2. Toggle **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.
4. Pin the extension from the puzzle-piece menu for quick access.

## Usage

### YouTube transcript

1. Open any `youtube.com/watch?v=...` page.
2. Open the popup — click the toolbar icon or press **⌘⇧O** (macOS) / **Ctrl+Shift+O** (other OS).
3. The transcript appears in the preview. From there:
   - Click any timestamp to jump to that moment in the video.
   - Type in the search box to filter segments.
   - Tick / untick toggles to shape the output.
   - **Copy transcript**, or click **TXT** / **SRT** to save.

### Summarise any web page

1. Open the popup on any regular web page (anything that isn't a YouTube watch page).
2. The transcript UI hides itself and a single **Summarise** button appears.
3. Click it. The extension reads the page's main content (the longest `<article>`, or `<main>` / `<body>` when the page is a list of short ones) and sends it to your configured AI provider.
4. Use **Copy**, **Save to Obsidian**, or **Save to Notion** on the result — same as the YouTube flow.

Restricted pages (`chrome://`, the Web Store, internal browser views) can't be read by extensions and will say so up front.

Reassign the shortcut at `chrome://extensions/shortcuts` if it clashes with something.

## Output formats

- **TXT** — plain text with an optional timestamp prefix per line and a metadata footer (title, channel, publish date, duration, URL).
- **SRT** — standard subtitle file, one cue per segment with the caption track's own timing, ending where the next cue begins.

## Summary + save (optional)

The **Summarise** button is opt-in and requires a BYOK (bring-your-own-key) for one of seven LLM providers, or a self-hosted OpenAI-compatible endpoint. Output is 5–7 bullet points covering the main topics. The "Custom instruction" input adds priorities the model should weight (e.g. *"key takeaways for beginners"*); pressing Enter triggers Summarise. The lock at its right edge decides how long the instruction lasts: unlocked (default) clears it when you open the popup on a different video or page, locked keeps it for every one.

### Setup

Open the **Settings** panel at the bottom of the popup and fill in only what you need:

#### AI provider
- **Provider** — DeepSeek, OpenAI, Anthropic Claude, Mistral, OpenRouter, Groq, Google Gemini, or **Custom endpoint (OpenAI-compatible)**.
- **Base URL** (Custom endpoint only) — e.g. `http://localhost:3001/v1`. The extension holds no permission for this host, so the server must allow the extension's origin via CORS; the Settings hint shows the exact `chrome-extension://…` origin. For FreeLLMAPI, add it to `DASHBOARD_ORIGINS`.
- **API key** — from your provider's dashboard.
- **Model** — Default, a short suggested list, or **Custom model ID…**. **↻** loads the full list of chat models your key can use from the provider.

Key and model are remembered per provider — switching provider and back restores both.

#### Save to Obsidian
- **Vault name** + **File path** — appends summaries to one Markdown file in your vault. Requires the [Advanced URI](https://github.com/Vinzent03/obsidian-advanced-uri) community plugin.

#### Save to Notion
1. Create an integration at [notion.so/my-integrations](https://www.notion.so/my-integrations) → copy the secret token.
2. Open the target Notion page → **⋯** menu → **Connections** → add your integration.
3. Copy the page's link (or just its 32-character ID).
4. Paste both into Settings.

All values are stored in `chrome.storage.local` and never synced.

## Privacy

Transcripts and page text are read directly from the active tab via `chrome.scripting` and stay in your browser. Preferences and credentials are in `chrome.storage.local` (local device only, not synced). No analytics, no telemetry, no third-party SDKs.

Network requests fire only on your action — a button click, or opening the popup with the opt-in **Auto** tick switched on — and only to the host of your **configured provider**:

- **Summarise** → `POST` to one of `api.deepseek.com`, `api.openai.com`, `api.anthropic.com`, `api.mistral.ai`, `openrouter.ai`, `api.groq.com`, or `generativelanguage.googleapis.com` (whichever you picked) with the transcript or page text — or, with **Custom endpoint**, to the base URL you entered.
- **↻ (load models)** → `GET` the configured provider's model list, only when you click it.
- **Save to Notion** → `PATCH https://api.notion.com/v1/blocks/<page>/children` with the summary content.
- **Save to Obsidian** → uses the local `obsidian://` URL scheme; never hits the network.

The **Auto** tick (off by default) is the one case where a Summarise request is sent without a click: with it on, opening the popup on a page you haven't already summarised sends the transcript or page text to your configured provider. Everything else needs an explicit click.

If you don't configure any AI features, the extension makes zero network requests.

## Limits

- Requires videos to have captions (manual or auto-generated).
- Does not support Shorts, live streams, or YouTube Music.
- Extraction fetches captions directly from YouTube's caption endpoint, briefly toggling the CC (subtitles) button to obtain the required token — no transcript-panel interaction, no scroll movement (even in theatre mode). If that fetch comes back empty, it falls back to reading a transcript already rendered on the page (only works if the panel happens to be open).
- YouTube occasionally renames DOM classes; if extraction breaks, inspect the transcript panel and update the selectors in `popup.js`.
- The CC button is matched by English aria-label text. Localised YouTube UIs (non-English) may report "no captions" even when captions are present — international support is a known gap.

## Update

Edit files, then return to `chrome://extensions` and click the refresh icon on this extension's card.

## Website

[summary.ectoplasma.org](https://summary.ectoplasma.org) is React with shadcn/ui. The source is in `web/` and the built pages are in `site/`, which Cloudflare Pages serves as they are. Don't edit `site/` by hand.

```
cd web
npm install
npm run dev     # work on it
npm run build   # rebuild site/, then commit both
```

Leave `web/`, `site/` and `wrangler.toml` out of the zip for the Chrome Web Store.
