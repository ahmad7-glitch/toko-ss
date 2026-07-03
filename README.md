# SS Barokah — Premium Printing & Stationery

A Next.js 15 web application for SS Barokah digital printing platform.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (no TypeScript)
- **Styling**: TailwindCSS v3
- **Animations**: Framer Motion
- **Backend**: Supabase (planned)
- **Icons**: Material Symbols Outlined
- **Font**: Plus Jakarta Sans

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/services` | Service Catalog |
| `/shop` | AICE Ice Cream Store |
| `/prices` | Transparent Price List |
| `/gallery` | Portfolio Gallery |
| `/contact` | Contact & Location |

## Architecture

Feature-Based Architecture under `src/`:
- `app/` — Next.js App Router pages
- `components/` — Shared reusable components (layout, ui, motion)
- `features/` — Feature-specific components grouped by page
- `lib/` — Utilities, configuration, constants
- `services/` — Business logic (WhatsApp, etc.)
- `hooks/` — Custom React hooks

## Environment Variables

Copy `.env.local` and fill in your Supabase credentials:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
