# AI Model Landing Page

A cutting-edge, design-led marketing site for an AI model that builds full-stack apps from chat conversations. Built with **TanStack Start**, **React**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

### Design (2026 Trends)
- **Expressive Typography**: Denton (serif) + Inter (grotesk) + Space Grotesk pairing
- **Spatial Depth**: Layered glass effects, soft noise/grain, subtle 3D gradients
- **Anti-Template Layouts**: Editorial grids, bento sections, asymmetry
- **High-Contrast Colors**: Electric Violet, Persimmon, Wasabi Green on deep charcoal
- **Motion as Content**: Scroll-linked reveals, sticky scenes, magnetic interactions

### Sections
1. **Hero**: Oversized wordmark, animated tagline, magnetic CTA, cursor trail
2. **Manifesto**: Scroll-pinned text reveal with parallax
3. **How It Works**: 3-step sticky scrollytelling
4. **Capabilities**: Bento grid with animated tiles
5. **Showcase**: Horizontal-scroll marquee of app archetypes
6. **Stats**: Animated counters with particle network
7. **FAQ**: Accordion with category filtering
8. **Footer**: Gradient mesh background, comprehensive links

### Motion Details
- Framer Motion for entrance/exit animations
- Lenis for buttery-smooth scroll
- Magnetic buttons with spring physics
- Text scramble on headings
- Marquee animations
- Scroll-triggered transforms
- Respects `prefers-reduced-motion`

### Easter Eggs
1. **Konami Code** (↑↑↓↓←→←→BA): Triggers confetti + secret message
2. **Logo Click** (7×): Flips site into hidden theme for 1 minute
3. **Hidden Messages**: Scattered throughout the site

## Tech Stack

- **Framework**: TanStack Start + React 18
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Animation**: Framer Motion + Lenis
- **TypeScript**: Full type safety
- **Bundler**: Vite

## Project Structure

```
src/
├── components/
│   └── landing/
│       ├── Hero.tsx
│       ├── Manifesto.tsx
│       ├── HowItWorks.tsx
│       ├── Capabilities.tsx
│       ├── Showcase.tsx
│       ├── Stats.tsx
│       ├── FAQ.tsx
│       └── Footer.tsx
├── routes/
│   ├── __root.tsx
│   └── index.tsx
├── styles.css
└── routeTree.gen.ts
```

## Design Tokens

All colors, fonts, gradients, and shadows are defined in `src/styles.css` via `@theme`:

```css
@theme {
  --color-primary: #8B5CF6;
  --color-secondary: #FF6B35;
  --color-accent: #84CC16;
  --font-display: 'Denton', serif;
  --font-body: 'Inter', sans-serif;
  --gradient-primary: linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%);
  /* ... */
}
```

No hard-coded colors in components!

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- WCAG 2.1 AA compliant
- Respects `prefers-reduced-motion`
- Keyboard navigable
- High contrast colors
- Semantic HTML

## Performance

- Optimized animations (GPU-accelerated)
- Lazy-loaded components
- Minimal bundle size
- Efficient scroll handling

## Credits

- Fonts: [Google Fonts](https://fonts.google.com/) (Denton, Inter, Space Grotesk)
- Icons: Native emoji
- Inspiration: 2026 web design trends

## License

MIT
