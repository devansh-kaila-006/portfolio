# Devansh Kaila — Portfolio

**Live:** [devansh-kaila.vercel.app](https://devansh-kaila.vercel.app/)

Multi-page personal engineering portfolio showcasing Forward Deployed Engineering work, agentic AI systems, streaming pipelines, reinforcement learning research, IEEE publication, and live Open VSX extensions.

## Highlights
- **Multi-Page App (`react-router-dom`):** `/`, `/experience`, `/work`, `/work/:projectId`, `/research`, `/stack`, `/contact`, and custom 404 page
- **5 Full Aesthetic Themes:** **Carbon Amber** (default), **Obsidian**, **Paper** (light serif editorial with on-demand Newsreader font), **Blueprint** (CAD navy millimeter grid), and **Phosphor** (CRT terminal scanlines) — persisted in `localStorage` and shareable via `?theme=<id>`
- **Interactive Architecture Diagrams:** Clickable/hoverable SVG node inspector across all 8 flagship systems, plus directional case-study drawer transitions
- **Live Open VSX Telemetry:** Pulls real-time download counts, versions, and update dates from `open-vsx.org` with a 5-minute `sessionStorage` cache and verified fallback
- **Power-User Utilities:** `⌘K` / `Ctrl+K` Command Palette, `` ` `` Interactive Terminal (`help`, `stats`, `theme`, `certs`, `ieee`, `cd`, `open`), filterable 2026 Build Log, `Grid` ↔ `Table` view toggle, tabbed `BibTeX / IEEE / APA / RIS` citations
- **Performance & Cross-Device Polish:** Vite `manualChunks` code-splitting, lazy-loaded secondary routes/modals/fonts, theme-adaptive skeleton loaders, boot splash (once per session, `Save-Data` aware), custom cursor (fine-pointer desktop only), floating scroll progress rail, and mobile safe-area / `dvh` / iOS input zoom hardening

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Stack
React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Framer Motion · React Router v7 · Lucide React · Self-hosted Geist / Geist Mono / Newsreader Variable fonts.

## Deployment
Configured for Vercel via `vercel.json` (immutable `/assets/*` caching headers + SPA rewrite fallback).
