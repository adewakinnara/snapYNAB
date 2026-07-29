# Deploying snapYNAB to Vercel

snapYNAB is two pieces:

- **Frontend** — the Vite/React SPA, built to `dist/` and served as Vercel static output.
- **Backend** — the Express API (`server/app.ts`) that does PDF text extraction, OCR (Tesseract), and image preprocessing (Sharp). It runs as a single Vercel serverless function (`api/[...path].ts`) that wraps the Express app directly — no rewrite needed for individual routes since the catch-all path (`[...path]`) matches every `/api/*` request.

`server/app.ts` holds the Express app (routes, no `.listen()`). `server/index.ts` imports it and calls `.listen()` for local dev only. `api/[...path].ts` imports the same app for Vercel.

Files added/changed for this: [vercel.json](vercel.json), [api/[...path].ts](api/[...path].ts), [server/app.ts](server/app.ts), [server/index.ts](server/index.ts).

## Prerequisites

1. A Vercel account (free Hobby tier works to start).
2. Node.js 22+ and npm.
3. Vercel CLI (already added as a devDependency).

## 1. Install dependencies

```bash
npm install
```

## 2. Log in to Vercel

```bash
npx vercel login
```

## 3. Link the project (first time only)

```bash
npx vercel link
```

Follow the prompts to link this directory to a Vercel project (creates one if it doesn't exist).

## 4. Local dev against Vercel's runtime (optional)

```bash
npx vercel dev
```

This runs the frontend + `api/[...path].ts` the same way Vercel's production runtime does. For day-to-day development, `npm run dev` (Vite + local Express on port 8787) is faster and still works unchanged.

## 5. Deploy

```bash
npx vercel        # preview deploy
npx vercel --prod  # production deploy
```

Vercel runs `npm run build` (per `vercel.json`), publishes `dist/` as static output, and deploys `api/[...path].ts` as a serverless function. Wire up the GitHub integration in the Vercel dashboard (Import Project → this repo) to get automatic deploys on push instead of running the CLI by hand.

## 6. Verify

```bash
curl https://<your-project>.vercel.app/api/health
```

Should return `{"ok":true}`. Then open the root URL and upload a statement to confirm end-to-end parsing works.

## Notes & gotchas

- **Function limits**: `vercel.json` sets `maxDuration: 60` and `memory: 1024` for the API function — OCR on scanned images can be slow. `maxDuration` above 10s and higher memory tiers may require a Vercel Pro plan; check your plan's limits in the dashboard if the function times out.
- **Upload size**: Vercel serverless functions cap request body size (commonly a few MB on Hobby, higher on Pro). The app's own `multer` limit allows up to 25 MB per file — large scanned PDFs/images may get rejected by Vercel's platform limit before reaching that code. Test with your actual file sizes and adjust `multer`'s `fileSize` limit in [server/app.ts](server/app.ts) down if needed, or upgrade plan.
- **Sharp / Tesseract on serverless**: `sharp` ships prebuilt binaries for Vercel's Linux build environment and works out of the box. `tesseract.js` downloads its language models (`eng`, `ind`) from a CDN at runtime — serverless functions have outbound internet access by default, so this works without extra config, but adds latency on cold starts.
- **Cold starts**: first request after idle will be slower (function cold start + OCR model download). Subsequent requests are faster while the function stays warm.
- **Local dev is unaffected**: `npm run dev` still runs the Vite dev server + local Express server on port 8787 exactly as before.

## Ongoing deploys

Once the GitHub integration is connected in the Vercel dashboard, every push to `main` deploys automatically. Manual deploys are still available via:

```bash
npx vercel --prod
```
