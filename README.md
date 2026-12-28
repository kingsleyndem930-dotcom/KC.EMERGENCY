# KC Emergency — Progressive Web App (PWA)

An AI-assisted emergency response and agency discovery platform initially focused on **Akwa Ibom State, Nigeria** and designed to expand nationwide.

> **Important:** KC Emergency is an agency-discovery and communication tool, **not** a dispatch service. Sample agency records in `src/lib/agencies.js` are placeholders only and contain no fabricated phone numbers.

## Tech Stack
- **Next.js 14** (App Router, JavaScript)
- **React 18** & **Tailwind CSS**
- **PWA:** Web App Manifest (`public/manifest.json`), SVG icons, Service Worker (`public/sw.js`), and offline fallback page (`/offline`)
- **API:** Server-side `/api/classify` route with Gemini AI support and deterministic rule-based fallback
- **Database:** Supabase PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`) with Row Level Security

## Getting Started

1. **Install Node.js LTS** from https://nodejs.org (if not already installed).
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables (optional for local testing):**
   Copy `.env.example` to `.env.local` and fill in your keys. Without `AI_API_KEY`, the app automatically uses the safe rule-based classifier.
4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser.
5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Project Structure
- `src/app/page.js` — Guest-first emergency category selection, description, location, and agency matching
- `src/app/offline/page.js` — Offline fallback page
- `src/app/api/classify/route.js` — Server-side AI classification with safe rule-based fallback
- `src/components/` — `AgencyCard`, `OfflineBanner`, `ServiceWorkerRegister`
- `src/lib/` — `categories.js`, `agencies.js` (sample records), `classify.js`, `matching.js`
- `public/` — `manifest.json`, `sw.js`, and SVG app icons
- `supabase/migrations/001_initial_schema.sql` — PostgreSQL schema with RLS
