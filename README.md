# Memora Frontend

Next.js 15+ frontend for Memora — AI-Powered Personal Life OS.

## Stack

- **Framework:** Next.js 15+ (App Router)
- **UI:** React 19 + Tailwind CSS v4
- **State:** Zustand
- **Calendar:** FullCalendar 6
- **Charts:** Recharts
- **Animation:** Framer Motion
- **Toasts:** Sonner
- **Icons:** Lucide React
- **Theme:** next-themes (dark/light/system)

## Getting Started

```bash
# Install dependencies
npm install

# Copy env file and configure
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── (app)/          # Authenticated route group with AppShell
│   │   ├── today/      # Dashboard
│   │   ├── chat/       # AI chat interface
│   │   ├── calendar/   # Calendar view
│   │   ├── projects/   # Projects management
│   │   ├── memory/     # Memory facts viewer
│   │   └── settings/   # User preferences
│   ├── globals.css     # Design tokens & theme
│   ├── layout.tsx      # Root layout with providers
│   └── page.tsx        # Redirect to /today
├── components/
│   ├── ui/             # Primitives (Button, Input, Card, Modal, Tag, Toggle)
│   ├── layout/         # AppShell (Topbar + Sidebar)
│   ├── dashboard/      # TodayTimeline, CompletionRing, WeekLoadBar
│   ├── chat/           # TypingIndicator, LiveContextPanel
│   └── calendar/       # EventCard, EventHoverCard, UnscheduledSidebar
├── stores/             # Zustand stores (8 stores)
├── lib/                # API client, utilities
├── hooks/              # useNotification
└── test/               # Vitest setup
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (unit tests) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run test:e2e` | Playwright (E2E tests) |

## Design System

**"Monochrome Precision"** — Dark-mode primary with DM Mono + DM Sans fonts, CSS custom properties for all design tokens, domain-specific accent colors.
