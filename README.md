# Batch — Custom Order Management for Specialty Bakeries

Batch is a mobile-first demo app for managing custom cake, wedding, and catering orders between customers and a local bakery (showcased here as "Sweet Bloom Bakery"). It includes the full request → quote → design approval → payment → tracking flow with shared mock data.

> Built with Lovable. Live preview: https://batch-cake-form.lovable.app

## Features

- **Customer request form** (`/`) — 6-step mobile form: event date, design inspiration upload, dietary needs, budget chips, description, submit
- **Bakery dashboard** (`/dashboard`) — incoming requests table, weekly calendar, status pills
- **Quote builder** (`/quote/$id`) — side-by-side customer summary + pricing form
- **Customer quote review** (`/review-quote/$id`) — quote acceptance with mock deposit payment
- **Design approval** (`/design`) — tabbed bakery/customer views, versioned design history, comment thread
- **Order tracking** (`/track/$id`) — vertical status timeline with current-step pulse animation
- Floating demo navigator to jump between all screens
- Warm cream/terracotta design system, Inter typography, fully responsive

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) v1 (React 19, SSR-ready)
- **Build tool:** Vite 7
- **Routing:** TanStack Router (file-based)
- **Data:** TanStack Query
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite`) with semantic tokens in `src/styles.css`
- **UI primitives:** shadcn/ui + Radix UI
- **Icons:** lucide-react
- **Forms / validation:** react-hook-form + zod
- **Toasts:** sonner
- **Deployment target:** Cloudflare Workers (`@cloudflare/vite-plugin`, `wrangler`)
- **Language:** TypeScript (strict)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 20+
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
bun install
# or: npm install

# 3. Start the dev server
bun run dev
# or: npm run dev
```

The app will be available at http://localhost:8080 (or the next free port).

### Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the Vite dev server |
| `bun run build` | Production build |
| `bun run build:dev` | Development-mode build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Run ESLint |
| `bun run format` | Format files with Prettier |

## Project Structure

```
src/
├── assets/              # Generated cake / inspiration images
├── components/
│   ├── demo-nav.tsx     # Floating screen switcher
│   └── ui/              # shadcn/ui components
├── lib/
│   ├── mock-data.ts     # Shared bakery + requests dataset
│   └── utils.ts
├── routes/
│   ├── __root.tsx       # Root layout, providers, meta
│   ├── index.tsx        # Customer request form
│   ├── dashboard.tsx    # Bakery dashboard
│   ├── quote.$id.tsx    # Quote builder (bakery)
│   ├── review-quote.$id.tsx  # Quote review (customer)
│   ├── design.tsx       # Design approval (tabbed)
│   └── track.$id.tsx    # Order tracking
├── styles.css           # Design tokens + Tailwind setup
├── router.tsx
└── server.ts            # SSR entry (Cloudflare Worker)
```

## Notes

- All data is mocked — there is no backend, database, or real payment processing.
- File uploads in the request form are local previews only (no storage).
- The "Send Request" button currently shows a confirmation toast; wire it to email later (intended recipient: `orders@sweetbloombakery.com`).

## License

MIT — see [LICENSE](./LICENSE).
