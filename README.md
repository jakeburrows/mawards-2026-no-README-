# M|AWARDS 2026

Bilingual (EN/JP) peer-voting app for Meltwater Tokyo office awards.

## Stack

- Vite + React + TypeScript
- Netlify Functions + Blobs (ballot storage)
- Shared office password (honor system)
- Admin CSV / tally endpoint

## Local

```bash
npm install
npm run dev
```

Set optional env in Netlify (or `.env` for local via Netlify plugin):

- `VOTE_PASSWORD` — defaults to `MoroEnereResp` if unset
- `ADMIN_TOKEN` — required for `/admin` CSV export

## Deploy

```bash
npx netlify deploy --prod
```

Voting closes **2026-12-11 23:59 JST**.

## Admin

Open `/admin`, paste `ADMIN_TOKEN`, download CSV or view category tallies (co-winners on ties).
