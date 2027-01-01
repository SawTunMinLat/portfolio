# Saw Tun Min Lat — Engineering Tech Portfolio

Personal proof-of-work portfolio showcasing 20+ years of experience in industrial automation, control systems, PLC/HMI engineering, and field commissioning.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Projects & Photos

1. Drop project photos into year-named folders under:
   `~/Pictures/portfolio/<year>/` (for example `~/Pictures/portfolio/2026/`, `~/Pictures/portfolio/2021/`, etc.)
2. Optimize and copy web-ready photos into `public/media/<year>/`.
3. Add or edit entries in `data/portfolio.ts` (`profile`, `highlights`, `timeline`, `projects`, `skills`).

## Static Build & Cloudflare Deployment

```bash
npm run build
```

Exports static files into `./out` for Cloudflare Workers Static Assets (`wrangler.jsonc`).
