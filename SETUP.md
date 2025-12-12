# Hacking Your Mind - Landing Page Setup

A high-converting, animated landing page built with Next.js, React, TailwindCSS, and Framer Motion.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **TailwindCSS** - Styling and responsive design
- **Framer Motion** - Animations and transitions

## Features

✅ Futuristic tech-themed design with gold circuit aesthetics
✅ Animated neural circuit SVG illustrations
✅ Scroll-triggered animations with Framer Motion
✅ Responsive mobile-first design
✅ Sticky navigation and mobile bottom CTA
✅ Accessibility support (prefers-reduced-motion)
✅ SEO optimized with metadata
✅ Two pricing tiers with conversion-focused copy
✅ FAQ accordion component
✅ 7-day guarantee section
✅ Social proof placeholders

## Project Structure

```
HackingMind/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Navigation.tsx      # Sticky nav with scroll effect
│   ├── Hero.tsx            # Hero section with CTAs
│   ├── PainSolution.tsx    # Pain points & solution method
│   ├── Benefits.tsx        # What you'll learn section
│   ├── ValueStack.tsx      # 3-card value display
│   ├── Pricing.tsx         # Two-tier pricing comparison
│   ├── Guarantee.tsx       # 7-day guarantee
│   ├── SocialProof.tsx     # Reader experiences
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── FinalCTA.tsx        # Bottom CTA section
│   ├── Footer.tsx          # Footer with links
│   ├── MobileCTA.tsx       # Sticky mobile bottom bar
│   └── svg/
│       ├── BrainCircuit.tsx    # Animated brain illustration
│       ├── CircuitBackground.tsx # Background circuit pattern
│       └── Icons.tsx           # All icon components
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## Design System

### Color Palette

- **Background:** `#07070A`, `#0B0B12` (near-black)
- **Primary Gold:** `#D4AF37` with gradient variations
- **Accent Glow:** `#FFB700` (amber)
- **Text:** Off-white and muted gray

### Typography

- **Font:** Inter (Google Fonts)
- **Headings:** Bold, 3xl-6xl responsive
- **Body:** Regular, lg-base responsive

### Components

- **Buttons:** Animated shine sweep on hover
- **Cards:** Glass morphism with border glow
- **Animations:** Respect `prefers-reduced-motion`

## Accessibility Features

✅ Semantic HTML structure
✅ ARIA labels where needed
✅ Keyboard navigation support
✅ High contrast ratios (WCAG AA)
✅ Reduced motion support for users with vestibular disorders
✅ Focus states on interactive elements

## Analytics Integration

Placeholder `onClick` handlers are included in CTA buttons for tracking:

- Primary CTA (Complete Kit)
- Secondary CTA (eBook Only)
- Mobile sticky CTA

Replace `console.log` and `alert()` with your analytics provider (Google Analytics, Plausible, etc.).

## Checkout Integration

Currently, CTA buttons show alerts. Replace with your payment processor:

```typescript
// In Hero.tsx, Pricing.tsx, FinalCTA.tsx, MobileCTA.tsx
const handleCTAClick = (product: 'bundle' | 'ebook') => {
  // Replace with Stripe, Gumroad, or your payment provider
  window.location.href = `/checkout?product=${product}`
}
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build
```

Deploy the `.next` folder to any Node.js hosting platform.

## Performance Optimizations

- Inline SVG (no external image requests)
- Lazy loading animations (scroll-triggered)
- Optimized Framer Motion (GPU-accelerated)
- TailwindCSS purging (production builds)
- Next.js automatic code splitting

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari iOS 12+
- Chrome Mobile Android

## Customization

### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  dark: { ... },
  gold: { ... },
}
```

### Update Copy

Edit component files directly or extract to a `content.ts` file for centralized management.

### Add New Sections

Create components in `/components` and import in `app/page.tsx`.

## License

This project is provided as-is for the specified product.

## Support

For issues or questions, refer to the Next.js and Framer Motion documentation:

- [Next.js Docs](https://nextjs.org/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
