# Aar Gee Info Solutions — AI Consulting Website

A modern, premium AI consulting website built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Theming**: next-themes (Dark/Light mode)
- **Font**: Inter (Google Fonts)

## Features

- 6 fully designed pages (Home, Services, About, Case Studies, Blog, Contact)
- Dark/Light mode toggle
- Responsive mobile-first design
- Animated particle background in hero
- Animated number counters
- Glassmorphism card effects
- SVG illustrations and icons
- Smooth scroll and section reveal animations
- SEO optimized with meta tags and Open Graph
- Sticky navigation with mobile hamburger menu
- Contact form with submission handling
- Newsletter subscription section
- Reusable component architecture

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, services preview, stats, case study highlight, testimonials, CTA |
| Services | `/services` | Detailed service descriptions, process section |
| About | `/about` | Vision, mission, founder, differentiators, timeline |
| Case Studies | `/case-studies` | 3 detailed case studies with metrics |
| Blog | `/blog` | Blog listing with featured post |
| Contact | `/contact` | Contact form, calendar placeholder, map placeholder |

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd aargee

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme, navbar, footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles and Tailwind theme
│   ├── about/              # About page
│   ├── blog/               # Blog page
│   ├── case-studies/       # Case Studies page
│   ├── contact/            # Contact page
│   └── services/           # Services page
├── components/
│   ├── icons/
│   │   └── ServiceIcons.tsx    # SVG service icons
│   ├── layout/
│   │   ├── Footer.tsx          # Site footer
│   │   ├── Navbar.tsx          # Sticky navigation
│   │   └── ThemeProvider.tsx   # Dark/light theme provider
│   ├── sections/
│   │   ├── CTASection.tsx      # Call-to-action section
│   │   ├── CaseStudyHighlight.tsx
│   │   ├── HeroSection.tsx     # Hero with particles
│   │   ├── ServicesPreview.tsx
│   │   ├── StatsSection.tsx    # Animated counters
│   │   └── TestimonialsSection.tsx
│   └── ui/
│       ├── AnimatedCounter.tsx
│       ├── FloatingElements.tsx
│       ├── GlassCard.tsx
│       ├── HeroIllustration.tsx
│       ├── ParticleBackground.tsx
│       ├── SectionHeading.tsx
│       └── SectionWrapper.tsx
└── lib/
    ├── constants.ts        # All content data
    └── utils.ts            # Utility functions
```

## Customization

- **Content**: Edit `src/lib/constants.ts` to update company info, services, case studies, testimonials, and blog posts
- **Colors**: Modify the CSS custom properties in `src/app/globals.css`
- **Theme**: Adjust the `@theme inline` block in `globals.css`

## Deploy on Vercel

The easiest way to deploy this site is via [Vercel](https://vercel.com).

## License

All rights reserved. Aar Gee Info Solutions.
