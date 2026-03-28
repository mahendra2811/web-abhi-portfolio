# Abhijeet Moond — Portfolio

A production-ready, single-page portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features

- **Hero** — Animated gradient mesh, typing role animation, particle grid
- **About** — Bio, animated counters, skill badges, floating photo card
- **Skills** — 5 category cards with animated progress bars
- **Portfolio** — Masonry grid, filter tabs, full lightbox with navigation
- **Services** — 4 service cards with hover glow effects
- **Testimonial** — Signature quote with personality cards
- **Contact** — Form with client-side validation and success/error states
- **Footer** — Social links, navigation, back-to-top

**DX / Performance extras:**
- Scroll progress bar (top of page)
- Animated dot cursor (desktop only)
- Active section tracking in navbar
- Sticky glassmorphism navbar
- Framer Motion scroll-triggered reveals (stagger)
- Next/Image optimization, lazy loading

## Setup

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Install

```bash
cd portfolo
pnpm install
```

### Add your photos

Place your 10 photos in `public/images/`:

```
public/
└── images/
    ├── photo-1.jpg   (hero / about)
    ├── photo-2.jpg
    ├── ...
    └── photo-10.jpg
```

Any reasonable JPG/PNG dimensions work — Next/Image handles optimization.

### Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
pnpm build
pnpm start
```

## Customise

All content lives in **`src/lib/data.ts`** — edit the `PERSON`, `STATS`, `SKILL_CATEGORIES`, `SERVICES`, `SOCIALS`, and `PORTFOLIO_ITEMS` constants.

Design tokens (colors, fonts) are in **`src/app/globals.css`** under the `@theme {}` block.

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| UI primitives | Radix UI (Dialog) |
| Font | Plus Jakarta Sans |
