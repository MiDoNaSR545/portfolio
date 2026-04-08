# Mohamed Ahmed Nasr — Developer Portfolio

A modern, production-ready developer portfolio built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** — App Router
- **Tailwind CSS** — Styling with custom design tokens
- **Framer Motion** — Animations & transitions
- **Axios** — GitHub API fetching
- **Formspree** — Contact form handling

## Design Features

- Dark mode by default (persisted in localStorage)
- Glassmorphism navbar with blur effect
- Smooth scroll-triggered reveal animations
- Typing effect hero section
- Animated skill progress bars
- Dynamic GitHub repositories (fetched live)
- Working contact form via Formspree
- Fully responsive (mobile + desktop)
- Custom fonts: Syne (display) + DM Sans (body) + JetBrains Mono

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

## Customization

### Contact Form (Formspree)
The contact form uses Formspree. To use your own endpoint:
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Replace the form ID in `components/Contact.tsx`:
   ```
   https://formspree.io/f/YOUR_FORM_ID
   ```

### Personal Info
Update your details in:
- `app/layout.tsx` — SEO metadata
- `components/Hero.tsx` — Name, intro text
- `components/About.tsx` — Bio, stats
- `components/Projects.tsx` — Project cards
- `components/Contact.tsx` — Email, links
- `components/Footer.tsx` — Footer links

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.tsx       # Root layout with fonts & metadata
│   └── page.tsx         # Main page assembling all sections
├── components/
│   ├── ThemeProvider.tsx # Dark/light mode context
│   ├── Navbar.tsx        # Fixed navbar with blur + active state
│   ├── Hero.tsx          # Hero with typing effect
│   ├── About.tsx         # About section with stat cards
│   ├── Skills.tsx        # Animated skill bars
│   ├── Projects.tsx      # Project cards with hover effects
│   ├── GitHub.tsx        # Live GitHub repos
│   ├── Contact.tsx       # Working contact form
│   ├── Footer.tsx        # Footer
│   └── Reveal.tsx        # Scroll-triggered reveal wrapper
├── tailwind.config.ts
├── next.config.js
└── package.json
```
