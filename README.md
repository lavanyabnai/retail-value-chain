# Retail AI Value Chain — BlueNorth AI

An interactive map of 35 AI & technology use cases across the modern retail enterprise value chain.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** icons

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### Option 1 — Vercel CLI (recommended)
```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub + Vercel UI
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

No environment variables required.

## Features
- 35 AI use cases across 6 domains
- Click any module for: description, analytics techniques, pioneering companies, and quantified impact
- 13 use cases tagged NEW for 2024–2025
- Keyboard navigation (Esc to close panel)
- Responsive layout

## Data
All module content is in `data/modules.ts` — easy to update with new use cases or research.
