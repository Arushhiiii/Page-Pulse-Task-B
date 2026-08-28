# Page Pulse

Page Pulse is a small web tool for the Digital Heroes Software Development qualification task. It accepts a public URL, fetches the page, and returns a compact audit report with status, timing, metadata, headings, image alt coverage, and approximate word count.

## Setup

```bash
cd Task_A
npm install
npm start
```

Open `http://localhost:3000`.

Run tests:

```bash
cd Task_A
npm test
```

## API Contract

`POST /api/audit`

Request:

```json
{
  "url": "https://example.com"
}
```

Success response:

```json
{
  "report": {
    "url": "https://example.com/",
    "status": 200,
    "responseTimeMs": 142,
    "title": "Example Domain",
    "metaDescription": "",
    "h1Count": 1,
    "imagesMissingAlt": 0,
    "approximateWordCount": 21
  }
}
```

Error response:

```json
{
  "error": {
    "code": "INVALID_URL",
    "message": "Enter a valid absolute URL, including https:// or http://."
  }
}
```

Handled error cases include missing URLs, invalid URLs, unsupported protocols, network failures, timeouts, non-HTML responses, and empty HTML.

## Design Decisions

1. I separated `auditUrl`, `normalizeUrl`, and `parseHtmlReport` so the risky network work is not mixed with parsing. This makes the parser easy to test without depending on live websites.
2. The API uses a single `POST /api/audit` endpoint because the request body can stay explicit and easy to extend later with options like timeout, device type, or authentication.
3. Non-HTML responses are rejected before parsing. A PDF or image URL might return a valid `200`, but treating it as a webpage would produce misleading report data.

## Deployment Notes

This app is ready for a free Node deployment service such as Render, Railway, Fly.io, or Cyclic. The runnable app is in `Task_A/`. The simplest deployment is the full Express app on Render because the backend serves the static frontend from `Task_A/public/`.

Recommended Render settings:

- Build command: `npm install`
- Start command: `npm start`
- Root directory: `Task_A`
- Node version: `22`

After deployment, include the live URL in the submission. The footer contains the required visible credit line: "Built for Digital Heroes Training Task", linked to `digitalheroesco.com`.

If deploying the backend and frontend separately:

1. Deploy the backend on Render as a Node web service.
   - Build command: `npm install`
   - Start command: `npm start`
   - Root directory: `Task_A`
   - Environment variable: `FRONTEND_ORIGIN=https://your-vercel-domain.vercel.app`
2. Deploy the frontend on Vercel as a static site.
   - Root directory: repository root
   - Build command: none
   - Output directory: `Task_A/public`
3. Set the frontend API base URL before `app.js` loads in `Task_A/public/index.html`:

```html
<script>
  window.PAGE_PULSE_API_BASE_URL = 'https://your-render-service.onrender.com';
</script>
```

## Loom Demo Script

Record a 2-3 minute walkthrough covering:

1. Open the live app and audit `https://example.com`.
2. Show one failure case, such as `ftp://example.com`, and point out the clear error message.
3. Open `Task_A/src/audit.js` and explain why parsing is separated from fetching.
4. Self-critique: with another day, I would add a queued worker or stricter SSRF protection before allowing high-volume public use.

## AI Usage

I used AI to pressure-test the edge cases and README structure. I adjusted the implementation to keep parsing isolated from network requests, made the error responses consistent, and kept the UI intentionally simple so the audit result stays easy to scan.
