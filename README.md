# Philip Ajik — Developer Portfolio

A modern, dark-themed, single-page developer portfolio built with React 19, Vite, Tailwind CSS 4, and Framer Motion.

## Tech Stack

- **React 19** with Vite
- **Tailwind CSS 4** (via Vite plugin)
- **Framer Motion** for animations
- **Lucide React** for UI icons
- **React Icons** (si, fa6) for brand icons
- **pnpm** as package manager

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
philip-portfolio/
├── public/
│   ├── philip.jpg              # Headshot (TODO: add your photo)
│   ├── favicon.svg             # Favicon
│   ├── og-image.svg            # Open Graph image
│   ├── sanivox-preview.svg     # SANIVOX project preview
│   ├── movie-website-preview.svg
│   ├── tote-bag-shop-preview.svg
│   └── Philip_Ajik_Resume.pdf  # Resume (TODO: add your resume)
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Next.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionLabel.jsx
│   │   └── Reveal.jsx
│   ├── data/
│   │   ├── profile.js
│   │   ├── socials.js
│   │   ├── skills.js
│   │   └── projects.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Content Management

All content lives in `src/data/*.js` files for easy editing without touching components:

- **profile.js** — Name, title, email, bio, headline, motivation
- **socials.js** — Social links (GitHub, LinkedIn, X, Telegram, Email)
- **skills.js** — Technical skills organized by category
- **projects.js** — Project details, links, stack, images

## TODOs for Philip

### Required Assets
- [ ] **Headshot**: Add `philip.jpg` to `public/` (288×288px recommended, face-centered)
- [ ] **Resume**: Add `Philip_Ajik_Resume.pdf` to `public/`

### Project Details to Confirm
- [ ] **Movie Website**: Confirm exact tech stack (currently listed as HTML, CSS, JavaScript)
- [ ] **Movie Website**: Add GitHub repository URL (hide Code button if private)
- [ ] **Tote Bag Shop**: Confirm features (product listing, cart, checkout flow)
- [ ] **Tote Bag Shop**: Confirm tech stack
- [ ] **Tote Bag Shop**: Add GitHub repository URL (hide Code button if private)

### Profile Updates
- [ ] **Email**: Update `philipajik@example.com` in `src/data/profile.js` and `src/data/socials.js`
- [ ] **LinkedIn**: Verify/update LinkedIn URL in `src/data/socials.js`
- [ ] **X/Twitter**: Verify/update X URL in `src/data/socials.js`
- [ ] **Telegram**: Verify/update Telegram URL in `src/data/socials.js`

### Optional Enhancements
- [ ] Replace SVG project previews with actual screenshots (recommended: 800×450px)
- [ ] Add Formspree form ID to Contact component for functional contact form
- [ ] Customize color theme in `src/index.css` if desired

## Deployment to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/philip-portfolio.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite + React — no config needed
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel project settings, go to "Domains"
   - Add your custom domain (e.g., `philipajik.dev`)
   - Follow DNS configuration instructions

## Accessibility

- Semantic HTML5 structure
- Single `<h1>` on the page
- Visible focus rings on all interactive elements
- Alt text for all images
- ARIA labels on icon-only links
- Keyboard navigable
- WCAG AA contrast ratios
- Respects `prefers-reduced-motion`

## Performance

- Lazy-loaded below-the-fold images
- No layout shift (explicit width/height on images)
- Fonts with `display=swap`
- Minimal dependencies
- Target: Lighthouse 90+ in all categories

## License

MIT — Feel free to use as a template for your own portfolio.