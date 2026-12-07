# IICM 9.0 website

Inter IIT Cultural Meet 9.0 · IIT Mandi · 25–29 Dec 2026.
Vite + React + TypeScript, with a React Three Fiber scroll journey through a Blender-generated snow village.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```

## Editing content (no code changes needed)

Everything visitors read lives in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | dates, email, socials, fee, about copy, convener's message, contacts, **`rulebookUrl`** (the hosted rulebook PDF) |
| `team.ts` | committees + members. Replace `Name TBA` placeholders; drop square photos in `public/images/team/` and set `photo` |
| `schedule.ts` | Day 0–4 slots. Replace `TBA` time/venue as the plan locks |
| `cups.ts` | the 13 cups and 50 events from the rulebook: points, team limits, rulebook pages (order = cabins on the 3D street) |
| `sponsors.ts` | 9.0 partner slots: fill `name` / `logo` when confirmed |
| `venues.ts`, `nights.ts` | venue and pro-night cards |

## The 3D village

`blender/build_village.py` generates the whole scene (terrain, cabins, the 13 cup cabins, the gate, the bonfire square, the forest and the camera rail) and exports `public/models/village.glb`.

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b -P blender/build_village.py -- --out public/models/village.glb
```

The script also renders `blender/preview_*.png` and saves `blender/village.blend`.
To retune the camera flight, move the `Cam_XX` / `Look_XX` empties (or edit `CAM_RAIL` in the script).
Their timing along the scroll is `CAM_PROGRESS` in `src/journey/store.ts`.

Images in `public/images/` were extracted from the proposal + sponsor brochure with `scripts/extract-assets.mjs`.

## Docker (self-hosting)

```bash
docker compose up -d --build     # → http://localhost:8080
```

Multi-stage build: Node builds the static site, unprivileged nginx serves it on port 8080 (SPA routing,
caching and security headers in `docker/nginx.conf`, health check at `/healthz`).
Hosting instructions for the institute's IT team are in [DEPLOY.md](DEPLOY.md).

To export a ready-to-load image for an x86 server:

```bash
docker buildx build --platform linux/amd64 -t iicm9-site:<version> --load .
docker save iicm9-site:<version> | gzip > release/iicm9-site-<version>-linux-amd64.tar.gz
```

## Rulebook

`public/docs/IICM-9.0-Rulebook.pdf` is a compressed copy of the official rulebook (Ghostscript `/ebook`).
Event data in `src/data/cups.ts` (points, team limits, rulebook page numbers) comes from it; the event pop-ups
and the Rulebook page deep-link into the PDF with `#page=N`. When the rulebook changes, replace the PDF and
update `cups.ts`.

## Deploy (Vercel)

Static site. `vercel.json` handles SPA routes. `npx vercel` (after `vercel login`) or drag `dist/` into any static host.
