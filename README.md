# Developer Portfolio Template

A production-ready, single-page developer portfolio built with React 19, Vite, Tailwind CSS 4, and Framer Motion. Designed for full-stack engineers to showcase their work, skills, and career direction.

## Overview

This portfolio template communicates the essentials within 30 seconds: who the developer is, what they build, their technical skills, featured projects, and what they're looking for next. Clean, dark-first aesthetic with code-inspired design touches.

## Features

- **Dark-first design** with code-inspired aesthetic — monospace labels, subtle grid/dot patterns, terminal-style prompt in hero
- **Dark/Light mode toggle** with localStorage persistence and system preference detection
- **Responsive layout** — mobile-first, breakpoints at 640px, 768px, 1024px, max content width 1100px
- **Smooth animations** via Framer Motion — fade/slide on scroll, typing effect in hero, hover states
- **Accessibility first** — semantic HTML, single `<h1>`, visible focus rings, alt text, ARIA labels, WCAG AA contrast, keyboard navigable
- **Performance optimized** — lazy-loaded images, no layout shift, fonts with `display=swap`
- **SEO & social sharing** — descriptive meta tags, Open Graph, Twitter cards, favicon
- **Content-driven architecture** — all copy, links, skills, and projects live in `src/data/*.js` for easy updates without touching components

## Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React 19, Vite, JavaScript (ES6+), Tailwind CSS 4 |
| **Animation** | Framer Motion |
| **Icons** | Lucide React (UI), React Icons (brand icons: si, fa6) |
| **Deployment** | Vercel (zero-config), Netlify, or any static host |
| **Package Manager** | pnpm |

## Project Structure

```
├── public/                      # Static assets
│   ├── headshot image
│   ├── favicon.svg
│   ├── og-image.svg
│   └── project previews
├── src/
│   ├── components/              # UI components
│   │   ├── Nav.jsx              # Sticky nav, section anchors, mobile menu, theme toggle
│   │   ├── Hero.jsx             # Headline, typing effect, headshot, social links
│   │   ├── About.jsx            # Bio, motivation, stats cards
│   │   ├── Skills.jsx           # Categorized skills with icons
│   │   ├── Projects.jsx         # Project grid
│   │   ├── ProjectCard.jsx      # Individual project card
│   │   ├── Next.jsx             # Career direction section
│   │   ├── Contact.jsx          # Email, socials, contact form
│   │   ├── Footer.jsx
│   │   ├── SectionLabel.jsx     # // comment-style section labels
│   │   ├── Reveal.jsx           # Scroll-triggered animations
│   │   └── ThemeToggle.jsx      # Dark/light mode switch
│   ├── context/
│   │   └── ThemeContext.jsx     # Theme state + persistence
│   ├── data/                    # Content layer (edit without touching components)
│   │   ├── profile.js           # Name, title, email, bio, headline
│   │   ├── socials.js           # Social links with imported icon components
│   │   ├── skills.js            # Skills organized by category
│   │   └── projects.js          # Project details, links, stack, images
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Tailwind, fonts, CSS variables, components
├── index.html                   # Meta tags, OG, Twitter cards
├── vite.config.js
└── package.json
```

## Page Sections

1. **Hero** — Name, animated typing headline, headshot, primary CTAs, social links
2. **About** — Motivation, what you're skilled at, what you're looking for, stat cards
3. **Skills** — Categorized (Frontend, Backend, Data & Visualization, DevOps & Tools) with icons
4. **Projects** — Project cards with preview, problem statement, role, stack tags, Live/Code buttons
5. **What's Next** — Career goals with icon cards, CTA to contact
6. **Contact** — Email with copy button, social links, external links, contact form
7. **Footer** — Copyright, built-with stack

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

## Design Principles

- **Restrained code aesthetic** — professional, not gimmicky; no neon glow or heavy gradients
- **Content first** — every element serves the narrative: who, what, skills, work, what's next
- **Minimal dependencies** — no UI kits, no backend, no database
- **Respect user preferences** — honors `prefers-reduced-motion`, `prefers-color-scheme`

## Customization Points

All user-facing content lives in `src/data/`:
- `profile.js` — identity, bio, headline
- `socials.js` — social links (icon components imported directly)
- `skills.js` — skill definitions with category and icon mappings
- `projects.js` — project data including stack, URLs, images, disclosures

Visual theme (colors, spacing, typography) defined as CSS variables in `src/index.css` under `@theme` with `[data-theme="light"]` overrides.

## License

MIT — free to use, adapt, and extend.