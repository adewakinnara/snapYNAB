# Deploying snapYNAB to Cloudflare

snapYNAB is two pieces:

- **Frontend** — the Vite/React SPA (`dist/`) served as Cloudflare Workers static assets.
- **Backend** — the Express API (`server/index.ts`) that does PDF text extraction, OCR (Tesseract), and image preprocessing (Sharp). These use native/CPU-heavy Node dependencies that can't run in a Workers isolate, so the API runs in a **Cloudflare Container** (a real Node.js runtime, orchestrated by a Worker + Durable Object).

One Worker (`worker/index.ts`) fronts both: it serves static assets directly, and forwards any `/api/*` request to the container.

Files added for this: [wrangler.jsonc](wrangler.jsonc), [worker/index.ts](worker/index.ts), [Dockerfile](Dockerfile), `.dockerignore`, `.assetsignore`.

## Prerequisites

1. **Cloudflare account** with Workers + Containers enabled (Containers is in beta — enable it in the dashboard under Workers & Pages → Containers if you haven't already).
2. **Docker Desktop** installed and running locally. Wrangler builds the container image with your local Docker before pushing it to Cloudflare.
3. **Node.js 22+** and npm.
4. Cloudflare's `wrangler` CLI (already added as a devDependency).

## 1. Install dependencies

```bash
npm install
```

## 2. Log in to Cloudflare

```bash
npx wrangler login
```

This opens a browser to authorize Wrangler against your Cloudflare account.

## 3. Review `wrangler.jsonc`

Key settings already configured:

- `assets.directory` → `./dist` (the Vite build output)
- `assets.run_worker_first` → `["/api/*"]` so API calls reach the Worker instead of falling through to static-asset handling
- `containers[0].image` → `./Dockerfile` (builds the Express API)
- `containers[0].instance_type` → `basic` (1/4 vCPU, 1 GiB RAM) — bump to `standard-1` or higher if OCR jobs are slow or run out of memory
- `durable_objects` binding `STATEMENT_PARSER` → routes requests to the container class

If you want a different Cloudflare account or a specific project name, edit `"name"` in `wrangler.jsonc` — it becomes your `*.workers.dev` subdomain and container app name.

## 4. Build the frontend

```bash
npm run build
```

This runs `tsc` + `vite build`, producing `dist/`, which the Worker serves as static assets.

## 5. Deploy

```bash
npm run deploy
```

This runs the build and then `wrangler deploy`, which will:

1. Build the Docker image from `Dockerfile` (needs Docker running).
2. Push the image to Cloudflare's container registry.
3. Upload `dist/` as static assets.
4. Deploy the Worker and roll out the container.

First deploy takes longer (image push + global pre-fetch). Subsequent deploys are faster; container rollouts are gradual (not instant like Worker code).

Wrangler prints your deployed URL, e.g. `https://snapynab.<your-subdomain>.workers.dev`.

## 6. Verify

```bash
curl https://snapynab.<your-subdomain>.workers.dev/api/health
```

Should return `{"ok":true}`. Then open the root URL in a browser and upload a statement to confirm end-to-end parsing works (this cold-starts the container, ~2-3s on the first request).

## Custom domain (optional)

In the Cloudflare dashboard: Workers & Pages → your Worker → Settings → Domains & Routes → Add a custom domain. Cloudflare handles DNS and TLS automatically if the domain's zone is already on Cloudflare.

## Notes & gotchas

- **Container cold starts**: the container sleeps after 10 minutes of inactivity (`sleepAfter` in `worker/index.ts`) and takes ~2-3s to wake on the next request. Increase `sleepAfter` if that first-request latency is a problem, at the cost of the container staying billed longer.
- **OCR needs outbound internet**: Tesseract.js downloads its language models (`eng`, `ind`) from a CDN at runtime inside the container. `enableInternet = true` is already set on the container class — don't remove it.
- **Scaling**: `getRandom(env.STATEMENT_PARSER, 3)` load-balances across up to 3 container instances (`max_instances: 3` in `wrangler.jsonc`). Raise both numbers if you expect concurrent uploads.
- **Local dev is unaffected**: `npm run dev` still runs the Vite dev server + local Express server exactly as before. The Cloudflare setup only applies to `npm run deploy`.
- **Containers is a beta product** — the API can change; keep `@cloudflare/containers` and `wrangler` updated.

## Ongoing deploys

Once set up, shipping changes is just:

```bash
git push origin main
npm run deploy
```

(No CI is wired up here — this repo pushes to GitHub for source control; deploys are manual via `npm run deploy`. Wire up a GitHub Action calling `wrangler deploy` with a `CLOUDFLARE_API_TOKEN` secret if you want deploys on push.)
