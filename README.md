# UXSense AI — Frontend

An **AI Conversational UX Auditor**. UXSense AI analyzes a website, simulates how a chosen persona moves through it, detects usability and accessibility issues, validates WCAG 2.2 conformance, generates copy-paste-ready code fixes, and answers questions in a conversational panel.

This repository is the **frontend only** — a production-quality React app with realistic placeholder data. There is no backend; the "audit" is simulated client-side so the full experience is navigable.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v3** (semantic design tokens)
- **React Router v6**
- **Framer Motion** (entrance + micro-interactions)
- **Recharts** (trend, severity, category charts)
- **lucide-react** (icons)
- shadcn-style UI primitives, hand-rolled in `src/components/ui`

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to /dist
npm run preview  # preview the production build
```

> Requires Node 18+.

## Routes

| Path                          | Screen                          |
| ----------------------------- | ------------------------------- |
| `/`                           | Landing (URL, upload, persona)  |
| `/loading`                    | Audit progress (auto-advances)  |
| `/dashboard`                  | Overview                        |
| `/dashboard/journey`          | Journey Timeline                |
| `/dashboard/accessibility`    | Accessibility (axe-style)       |
| `/dashboard/wcag`             | WCAG Mapping (POUR)             |
| `/dashboard/persona`          | Persona Report                  |
| `/dashboard/recommendations`  | AI Recommendations              |
| `/dashboard/chat`             | AI Chat                         |
| `/dashboard/code`             | Code Generator                  |
| `/dashboard/color-blindness`  | Color Blindness Simulator       |
| `/dashboard/settings`         | Settings                        |

The landing page's **Start Audit** sends you to `/loading`, which simulates the
scan and then lands on the dashboard.

## Project structure

```
src/
├── components/
│   ├── ui/          # shadcn-style primitives (button, card, badge, tabs, …)
│   ├── layout/      # Sidebar, Topbar, DashboardLayout
│   ├── landing/     # LandingNav, PersonaSelector, ScreenshotUpload
│   └── shared/      # Logo, PageHeader, ScoreCard, ScoreRing, SeverityBadge
├── pages/           # one file per route
├── data/
│   └── mockData.js  # all placeholder audit data (single source of truth)
├── lib/
│   └── utils.js     # cn(), severity + score helpers
├── App.jsx          # routes
├── main.jsx         # app entry
└── index.css        # tokens + base styles
```

## Customising

All content lives in `src/data/mockData.js` — swap the audited site, scores,
findings, journey steps, WCAG violations, personas, and code fixes there and the
whole UI updates. Design tokens (colors, radius) are CSS variables in
`src/index.css` and mapped in `tailwind.config.js`.
