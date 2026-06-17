# Design Document: HomiLearn Website

## Overview

The HomiLearn website is a premium, cinematic single-page marketing site for an AI-powered learning platform targeting students in Classes VI–XII. The architecture prioritizes:

- **Performance**: Server-side rendering for instant content delivery and SEO
- **Cinematic experience**: Scroll-driven animations orchestrated through a centralized motion system
- **Maintainability**: Component-based architecture with strict TypeScript and a well-defined design system
- **Accessibility**: ARIA-compliant, keyboard-navigable, reduced-motion aware

The website is built as a Next.js 14+ App Router application with TypeScript strict mode, Tailwind CSS 3.4+, Framer Motion 11+, and shadcn/ui as the component library foundation.

### Design Rationale

The architecture follows a **section-based composition pattern** where the homepage is composed of independent, self-contained section components. Each section manages its own scroll-triggered animations via shared hooks, receives static content through co-located data files, and renders server-side for SEO. This approach enables parallel development, independent testing, and predictable performance characteristics.

---

## Architecture

### High-Level Architecture Diagram

```mermaid
graph TD
    subgraph "Next.js App Router"
        Layout["RootLayout (Server)"]
        Page["HomePage (Server)"]
    end

    subgraph "Client Boundary"
        Nav["NavigationBar (Client)"]
        Sections["Section Components (Client)"]
        AnimCtx["AnimationProvider (Client)"]
    end

    subgraph "Shared Infrastructure"
        Hooks["Custom Hooks"]
        Utils["Utilities"]
        Theme["Design System / Theme"]
    end

    Layout --> Page
    Layout --> Nav
    Page --> Sections
    Sections --> AnimCtx
    Sections --> Hooks
    Nav --> Hooks
    Sections --> Theme
    Nav --> Theme
```

### Rendering Strategy

| Layer | Rendering | Reason |
|-------|-----------|--------|
| RootLayout | Server | Metadata, fonts, global styles |
| HomePage | Server | SEO-critical content (headings, body text) |
| Section wrappers | Server | Static HTML structure |
| Interactive content | Client (`"use client"`) | Scroll animations, intersection observers |
| Navigation | Client | Scroll state, mobile menu toggle |

The `"use client"` boundary is pushed as deep as possible. Section wrapper markup renders server-side with static text content; only the animation and interaction layer hydrates on the client.

### Component Hierarchy

```mermaid
graph TD
    RootLayout --> Metadata["generateMetadata()"]
    RootLayout --> SkipNav["SkipNavigation"]
    RootLayout --> NavigationBar
    RootLayout --> Main["main#content"]

    Main --> HeroSection
    Main --> ProblemSection
    Main --> HomiIntroSection
    Main --> ProductShowcase
    Main --> VivaAISection
    Main --> AdaptiveLearningSection
    Main --> BoardCoverageSection
    Main --> ParentDashboardSection
    Main --> TeacherSection
    Main --> ProofSection
    Main --> FinalCTASection
    Main --> Footer

    NavigationBar --> NavLinks
    NavigationBar --> MobileMenu
    NavigationBar --> NavLogo

    ProductShowcase --> StickyScrollContainer
    StickyScrollContainer --> ProductScreen["ProductScreen × 4"]
    StickyScrollContainer --> ProgressIndicator
```

---

## Components and Interfaces

### Core Section Components

Each section follows a consistent pattern:

```typescript
// Pattern for all section components
interface SectionProps {
  id: string;
  className?: string;
}

// Example: HeroSection
export function HeroSection({ id, className }: SectionProps): JSX.Element;
```

### Navigation Bar

```typescript
interface NavigationBarProps {
  links: NavLink[];
}

interface NavLink {
  label: string;
  href: string;
}

// Internal state managed via hooks
// - scrolled: boolean (past hero threshold)
// - mobileMenuOpen: boolean
```

### Animation System Interfaces

```typescript
// Central animation configuration
interface AnimationConfig {
  /** Viewport intersection threshold (0-1) to trigger entrance */
  threshold: number;
  /** Whether reduced-motion is preferred */
  reducedMotion: boolean;
}

// Hook: useScrollAnimation
interface UseScrollAnimationOptions {
  threshold?: number;       // default: 0.2
  once?: boolean;           // default: true
  duration?: number;        // default: 500 (ms)
  delay?: number;           // default: 0 (ms)
}

interface UseScrollAnimationReturn {
  ref: React.RefObject<HTMLElement>;
  isInView: boolean;
  animationProps: MotionProps;
}

// Hook: useStickyScroll (for Product Showcase)
interface UseStickyScrollOptions {
  totalScreens: number;
  transitionDuration?: number; // default: 400 (ms)
}

interface UseStickyScrollReturn {
  containerRef: React.RefObject<HTMLElement>;
  activeIndex: number;
  progress: number; // 0-1 normalized scroll progress
}

// Hook: useReducedMotion
function useReducedMotion(): boolean;

// Hook: useSequentialReveal (for Problem Section, Teacher Section)
interface UseSequentialRevealOptions {
  itemCount: number;
  staggerDelay?: number;    // default: 200 (ms)
  threshold?: number;       // default: 0.2
}

interface UseSequentialRevealReturn {
  containerRef: React.RefObject<HTMLElement>;
  visibleItems: boolean[];  // which items are currently visible
  allRevealed: boolean;
}
```

### Product Showcase

```typescript
interface ProductScreen {
  id: string;
  heading: string;
  subtitle: string;
  visual: React.ReactNode; // Mockup UI component
}

interface ProductShowcaseProps extends SectionProps {
  screens: ProductScreen[];
}
```

### Proof Section

```typescript
interface Metric {
  value: string;
  label?: string;
}

interface Testimonial {
  quote: string;
  role: "Student" | "Parent" | "Teacher";
  author?: string;
}

interface ProofSectionProps extends SectionProps {
  metrics: Metric[];
  testimonials: Testimonial[];
}
```

### Board Coverage

```typescript
interface BoardCard {
  title: string;
  tagline: string;
  decorativeElement?: React.ReactNode; // Abstract gradient/geometric
}

interface BoardCoverageSectionProps extends SectionProps {
  cards: BoardCard[];
}
```

### SEO Utilities

```typescript
// Metadata generation per page
interface PageSEO {
  title: string;          // max 60 chars
  description: string;    // max 160 chars
  ogImage?: string;
  path: string;
}

function generatePageMetadata(seo: PageSEO): Metadata;

// Structured data
function generateOrganizationSchema(): WithContext<Organization>;
function generateProductSchema(): WithContext<Product>;
```

---

## Data Models

### Content Data Structure

All static content is co-located in a `data/` directory as TypeScript constants, enabling type-safe content management without a CMS:

```typescript
// data/hero.ts
export const heroContent = {
  headline: "Learning that knows your child.",
  subheadline: "Every question. Every chapter. Every breakthrough.",
  supporting: "An AI learning companion for Classes VI–XII. Built for NCERT, Gujarat Board and ICSE.",
  primaryCTA: { label: "Start Learning Free", href: "/signup" },
  secondaryCTA: { label: "Watch Homi in Action", href: "#product-showcase" },
} as const;

// data/navigation.ts
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Meet Homi", href: "#homi-intro" },
  { label: "Students", href: "/students" },
  { label: "Parents", href: "/parents" },
  { label: "Teachers", href: "/teachers" },
  { label: "Schools", href: "/schools" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// data/problem.ts
export const problemFrames: string[] = [
  "Some children ask questions.",
  "Some stay silent.",
  "The silent ones fall behind.",
  "Not because they can't learn. Because they don't always get the help they need when they need it.",
  "Homi never gets tired. Never judges. Never rushes.",
];

// data/product-screens.ts
export const productScreens: ProductScreen[] = [
  { id: "ask", heading: "Ask anything", subtitle: "Natural language input..." },
  { id: "learn", heading: "Learn your way", subtitle: "Adaptive explanations..." },
  { id: "practice", heading: "Practice until it clicks", subtitle: "..." },
  { id: "progress", heading: "Know you're improving", subtitle: "..." },
];

// data/proof.ts
export const metrics: Metric[] = [
  { value: "3 Boards" },
  { value: "24/7" },
  { value: "100,000+ Questions Answered" },
  { value: "Thousands of Study Sessions" },
];

export const testimonials: Testimonial[] = [
  { quote: "...", role: "Student" },
  { quote: "...", role: "Parent" },
  { quote: "...", role: "Teacher" },
];
```

### Design Token Model

```typescript
// Tailwind theme extension (tailwind.config.ts)
const theme = {
  colors: {
    background: {
      primary: "#050505",
      secondary: "#0f0f0f",
    },
    text: {
      primary: "#ffffff",
      muted: "#a1a1aa",
    },
    accent: {
      indigo: "#6366f1",   // Interactive elements
      violet: "#8b5cf6",   // Gradient endpoints, highlights
    },
  },
  spacing: {
    "section-gap": "80px",
    "block-gap": "32px",
  },
  fontSize: {
    "hero-heading": ["clamp(48px, 6vw, 80px)", { lineHeight: "1.1" }],
    "section-heading": ["clamp(32px, 4vw, 56px)", { lineHeight: "1.2" }],
    body: ["16px", { lineHeight: "1.6" }],
  },
} as const;
```

### Animation Presets

```typescript
// lib/animation-presets.ts
export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
} as const;

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, ease: "easeOut" },
} as const;

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } },
} as const;

// Reduced motion fallback: display final state immediately
export const noMotion = {
  initial: undefined,
  animate: undefined,
  transition: { duration: 0 },
} as const;
```

---

## Error Handling

### Graceful Degradation Strategy

| Scenario | Handling |
|----------|----------|
| JavaScript disabled | All content visible via SSR; animations absent but content intact |
| Intersection Observer unsupported | Fallback: all content visible immediately (no scroll triggers) |
| Font loading failure | System font stack fallback defined in Tailwind config |
| Image loading failure | Skeleton placeholder with background color; alt text visible |
| Animation frame drops | Framer Motion's `useReducedMotion` disables complex sequences |
| Mobile menu state corruption | Menu auto-closes on route change and resize above 768px |

### Error Boundaries

```typescript
// components/error-boundary.tsx
// Wraps each major section to prevent one section's error from breaking the page
interface SectionErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode; // defaults to empty section-height div
  sectionName: string;
}
```

Each section is wrapped in an error boundary so a rendering failure in one section (e.g., Product Showcase) doesn't crash the entire page. The fallback renders an appropriately-sized empty container to prevent layout shift.

### Loading States

- **Fonts**: `font-display: swap` with size-adjusted fallback to prevent CLS
- **Images**: Blur placeholder via Next.js `Image` component with `placeholder="blur"`
- **Heavy sections**: Skeleton UI matching final dimensions during hydration

---

## Testing Strategy

### Why Property-Based Testing Does Not Apply

This feature is a **marketing website** composed primarily of:
- Declarative UI rendering (component composition, Tailwind styling)
- Static content display (text, images, mockups)
- Scroll-driven animations (Framer Motion declarative API)
- Configuration-based SEO metadata

There is no meaningful pure business logic with variable inputs where generating random test cases across 100+ iterations would find more bugs than example-based tests. The behavior is deterministic for fixed content, and "correctness" is defined by visual output and accessibility compliance rather than computational invariants.

### Testing Approach

#### 1. Unit Tests (Vitest + React Testing Library)

- **Component rendering**: Verify each section renders required text, headings, buttons, and ARIA attributes
- **Navigation behavior**: Test mobile menu toggle, glass-morphism state based on scroll position
- **Accessibility**: Assert proper heading hierarchy, ARIA labels, focus management, skip navigation
- **SEO metadata**: Verify generated metadata has correct title length (≤60), description length (≤160), required OG tags
- **Responsive logic**: Test conditional rendering at breakpoint thresholds
- **Reduced motion**: Verify animation hooks return static values when `prefers-reduced-motion` is enabled

#### 2. Integration Tests (Playwright)

- **Full-page rendering**: Verify all 12 sections render in correct order
- **Scroll interactions**: Test sticky-scroll Product Showcase transitions, sequential Problem Section reveals
- **Navigation**: Test all nav links, mobile menu open/close, keyboard navigation flow
- **Responsive layouts**: Visual assertions at 320px, 768px, 1024px, 1440px, 2560px
- **Accessibility audit**: Automated axe-core scan on full page

#### 3. Performance Tests (Lighthouse CI)

- **Core Web Vitals**: Automated Lighthouse CI in CI/CD pipeline targeting LCP < 2.5s, CLS < 0.1, INP < 200ms
- **Bundle analysis**: `@next/bundle-analyzer` to track JS payload size
- **Animation performance**: Manual profiling for 60fps during scroll animations

#### 4. Visual Regression Tests (Playwright Screenshots)

- **Section screenshots**: Capture each section at mobile/tablet/desktop breakpoints
- **Dark theme consistency**: Verify no unintended light backgrounds or low-contrast text
- **Animation final states**: Screenshot sections after animations complete

#### 5. Accessibility Testing

- **Automated**: axe-core via Playwright on every page
- **Manual**: Screen reader testing (VoiceOver, NVDA), keyboard-only navigation walkthrough
- **Focus trap verification**: Ensure mobile menu allows escape via Escape key

### Test Configuration

```
vitest.config.ts    — Unit tests with jsdom environment
playwright.config.ts — Integration, visual regression, accessibility
lighthouserc.js     — Performance budget enforcement
```

---

## File and Folder Structure

```
homilearn-website/
├── app/
│   ├── layout.tsx                 # RootLayout: fonts, metadata, providers
│   ├── page.tsx                   # HomePage: section composition (Server Component)
│   ├── globals.css                # Tailwind directives, CSS custom properties
│   ├── sitemap.ts                 # Dynamic sitemap generation
│   ├── robots.ts                  # robots.txt generation
│   └── (marketing)/               # Route group for future pages
│       ├── pricing/page.tsx
│       ├── about/page.tsx
│       └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── navigation-bar.tsx     # Sticky nav with glass-morphism
│   │   ├── mobile-menu.tsx        # Mobile navigation drawer
│   │   ├── skip-navigation.tsx    # Skip-to-content link
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── problem-section.tsx
│   │   ├── homi-intro-section.tsx
│   │   ├── product-showcase.tsx
│   │   ├── viva-ai-section.tsx
│   │   ├── adaptive-learning-section.tsx
│   │   ├── board-coverage-section.tsx
│   │   ├── parent-dashboard-section.tsx
│   │   ├── teacher-section.tsx
│   │   ├── proof-section.tsx
│   │   └── final-cta-section.tsx
│   ├── ui/                        # shadcn/ui components (customized)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── shared/
│   │   ├── section-wrapper.tsx    # Common section layout (padding, id, aria)
│   │   ├── device-mockup.tsx      # Reusable device frame
│   │   ├── animated-text.tsx      # Reusable text reveal component
│   │   └── error-boundary.tsx
│   └── visuals/
│       ├── hero-visual.tsx        # Question → Understanding → Confidence flow
│       ├── learning-path.tsx      # 4-stage path visualization
│       ├── viva-demo.tsx          # Speaking/listening/confidence visual
│       └── dashboard-mockup.tsx   # Parent dashboard UI mockup
├── hooks/
│   ├── use-scroll-animation.ts
│   ├── use-sticky-scroll.ts
│   ├── use-sequential-reveal.ts
│   ├── use-reduced-motion.ts
│   ├── use-scroll-position.ts    # For nav glass-morphism trigger
│   └── use-media-query.ts
├── lib/
│   ├── animation-presets.ts       # Shared Framer Motion variants
│   ├── seo.ts                     # Metadata generation utilities
│   ├── structured-data.ts         # Schema.org JSON-LD generators
│   └── utils.ts                   # cn() helper, misc utilities
├── data/
│   ├── hero.ts
│   ├── navigation.ts
│   ├── problem.ts
│   ├── homi-intro.ts
│   ├── product-screens.ts
│   ├── viva-ai.ts
│   ├── adaptive-learning.ts
│   ├── board-coverage.ts
│   ├── parent-dashboard.ts
│   ├── teacher.ts
│   ├── proof.ts
│   └── final-cta.ts
├── styles/
│   └── fonts.ts                   # Font configuration (next/font)
├── public/
│   ├── images/                    # Optimized static images
│   ├── og/                        # OpenGraph images
│   └── fonts/                     # Self-hosted font files (if any)
├── tests/
│   ├── unit/                      # Vitest + RTL tests
│   │   ├── components/
│   │   ├── hooks/
│   │   └── lib/
│   ├── integration/               # Playwright tests
│   │   ├── homepage.spec.ts
│   │   ├── navigation.spec.ts
│   │   ├── accessibility.spec.ts
│   │   └── responsive.spec.ts
│   └── visual/                    # Playwright screenshot tests
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── lighthouserc.js
└── package.json
```

---

## Performance Strategy

### Bundle Optimization

- **Code splitting**: Each section component is dynamically importable via `next/dynamic` for below-fold sections
- **Tree shaking**: Import only used Framer Motion features (`motion`, `useInView`, `useScroll`)
- **Font optimization**: `next/font` with `display: swap` and preloaded subset for above-fold text
- **Image optimization**: Next.js `<Image>` with WebP/AVIF format negotiation, responsive `sizes` attribute

### Loading Priority

| Priority | Assets |
|----------|--------|
| Critical | Fonts (subset), Hero section HTML, Navigation CSS |
| High | Hero visual, above-fold images |
| Medium | Section components below fold (lazy hydration) |
| Low | OG images, non-essential decorative elements |

### Animation Performance

- Use `transform` and `opacity` only (GPU-composited properties)
- Avoid animating `width`, `height`, `margin`, `padding` (trigger layout)
- Use `will-change: transform` sparingly on actively animating elements
- Framer Motion `layout` animations avoided unless necessary (expensive)
- `useReducedMotion` hook gates all motion, preventing unnecessary computation

### Core Web Vitals Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| LCP < 2.5s | SSR + font preload + priority hero image | 
| CLS < 0.1 | Explicit dimensions on images, font size-adjust fallback |
| INP < 200ms | Minimal JS on interaction path, no blocking handlers |

---

## SEO Architecture

### Metadata Strategy

```typescript
// app/layout.tsx — Base metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://homilearn.com"),
  title: { default: "HomiLearn — AI Learning Companion", template: "%s | HomiLearn" },
  description: "AI-powered learning companion for Classes VI–XII...",
  openGraph: { type: "website", locale: "en_IN", siteName: "HomiLearn" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
```

### Structured Data

- **Organization**: Company name, logo, social links
- **Product**: HomiLearn product with description, offers, rating
- **WebPage**: Per-page type annotation
- **BreadcrumbList**: For multi-page navigation

### Semantic HTML Rules

- Single `<h1>` per page (Hero headline)
- Sequential `<h2>` per section, `<h3>` for sub-headings within sections
- `<nav>` for navigation, `<main>` for content, `<section>` for each homepage section with `aria-label`
- All CTA text in HTML (not embedded in images or SVGs)

---

## Correctness Properties

This feature is a marketing website composed primarily of declarative UI rendering, static content display, scroll-driven animations, and configuration-based SEO metadata. There is no meaningful pure business logic with variable inputs where property-based testing would discover bugs beyond what example-based tests provide. The following properties define the correctness constraints verified through example-based tests, automated audits, and CI enforcement.

### Property 1: Content Rendering Integrity

All section components SHALL render their specified text content (headlines, subheadlines, CTAs, metric values, testimonial text) exactly as defined in the content data files, with no missing or altered strings. Verified by unit tests asserting rendered text matches data source constants.

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 3.3, 4.1, 5.2, 6.1, 6.3, 7.3, 8.2, 9.1, 10.1, 11.1, 12.1, 12.2**

### Property 2: Heading Hierarchy Compliance

Every page SHALL contain exactly one `<h1>` element, and heading levels SHALL be sequential without skipping (h1 → h2 → h3, never h1 → h3). Verified by integration tests querying the DOM heading structure.

**Validates: Requirements 15.1**

### Property 3: Accessibility Contrast Compliance

All text elements SHALL maintain a minimum contrast ratio of 4.5:1 for body text and 3:1 for large text against their computed background color, including muted text (#a1a1aa) against dark backgrounds (#050505, #0f0f0f). Verified by automated axe-core audits.

**Validates: Requirements 13.6, 17.3**

### Property 4: SEO Metadata Constraint Compliance

Generated meta titles SHALL not exceed 60 characters and meta descriptions SHALL not exceed 160 characters on any page. All pages SHALL include og:title, og:description, og:image, og:url, og:type, twitter:card, twitter:title, twitter:description, and twitter:image tags. Verified by unit tests on metadata generation utilities.

**Validates: Requirements 15.2, 15.6**

### Property 5: Responsive Layout Integrity

No page SHALL produce horizontal overflow (scrollbar) at any viewport width from 320px to 2560px. All interactive elements SHALL have a minimum touch target of 44×44px at viewports below 768px. Verified by Playwright tests at standard breakpoints.

**Validates: Requirements 18.1, 18.3**
