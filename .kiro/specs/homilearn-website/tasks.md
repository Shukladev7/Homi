# Implementation Plan: HomiLearn Website

## Overview

Build a premium, cinematic marketing website for HomiLearn using Next.js 14+ (App Router), TypeScript strict mode, Tailwind CSS 3.4+, Framer Motion 11+, and shadcn/ui. Implementation follows dependency order: project setup → shared infrastructure → layout → sections (page order) → SEO/performance → testing.

## Tasks

- [x] 1. Project setup and configuration
  - [x] 1.1 Initialize Next.js 14+ project with TypeScript strict mode and App Router
    - Run `npx create-next-app@latest` with TypeScript, ESLint, Tailwind CSS, App Router options
    - Install dependencies: `framer-motion@^11`, `shadcn/ui`, `clsx`, `tailwind-merge`
    - Configure `tsconfig.json` with strict mode enabled and path aliases (`@/`)
    - Configure `next.config.ts` with image optimization domains and font preloading
    - _Requirements: 19.1, 19.2, 19.3, 19.4, 19.5_

  - [x] 1.2 Configure Tailwind CSS design tokens and theme
    - Extend `tailwind.config.ts` with custom colors (background primary #050505, secondary #0f0f0f, text primary #ffffff, muted #a1a1aa, accent indigo #6366f1, violet #8b5cf6)
    - Add custom spacing tokens (section-gap: 80px, block-gap: 32px)
    - Add custom font sizes with clamp values (hero-heading, section-heading, body)
    - Configure font family stack with system font fallbacks
    - _Requirements: 13.1, 13.2, 13.3, 19.2_

  - [x] 1.3 Set up shadcn/ui and global styles
    - Initialize shadcn/ui with dark theme configuration
    - Create `app/globals.css` with Tailwind directives and CSS custom properties
    - Install and customize Button and Card components to match dark-first design system
    - _Requirements: 19.4, 13.1_

  - [x] 1.4 Configure fonts
    - Create `styles/fonts.ts` with `next/font` configuration using `font-display: swap`
    - Set up size-adjusted fallback font to prevent CLS
    - Import and apply fonts in `app/layout.tsx`
    - _Requirements: 16.2, 16.5_

  - [x] 1.5 Set up testing infrastructure
    - Install and configure Vitest with jsdom environment (`vitest.config.ts`)
    - Install React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`)
    - Install and configure Playwright (`playwright.config.ts`) with breakpoint viewports (320, 768, 1024, 1440, 2560)
    - Add test scripts to `package.json`
    - _Requirements: 15.7_

- [x] 2. Shared infrastructure (hooks, utilities, animation presets)
  - [x] 2.1 Create animation presets and utility library
    - Create `lib/animation-presets.ts` with `fadeUp`, `fadeIn`, `staggerContainer`, and `noMotion` presets as defined in design
    - Create `lib/utils.ts` with `cn()` helper using `clsx` and `tailwind-merge`
    - _Requirements: 14.1, 14.2_

  - [x] 2.2 Implement `useReducedMotion` hook
    - Create `hooks/use-reduced-motion.ts` that returns boolean for `prefers-reduced-motion` media query
    - Use `window.matchMedia` with SSR-safe initialization
    - _Requirements: 14.5, 17.6_

  - [x] 2.3 Implement `useScrollAnimation` hook
    - Create `hooks/use-scroll-animation.ts` with Framer Motion `useInView`
    - Accept options: threshold (default 0.2), once (default true), duration (default 500ms), delay (default 0)
    - Return ref, isInView boolean, and animationProps (using presets or noMotion based on reduced motion)
    - _Requirements: 14.2, 14.5, 14.6_

  - [x] 2.4 Implement `useStickyScroll` hook
    - Create `hooks/use-sticky-scroll.ts` for Product Showcase sticky scroll behavior
    - Accept totalScreens and transitionDuration options
    - Return containerRef, activeIndex, and normalized progress (0-1)
    - Use Framer Motion `useScroll` and `useTransform`
    - _Requirements: 5.1, 5.3_

  - [x] 2.5 Implement `useSequentialReveal` hook
    - Create `hooks/use-sequential-reveal.ts` for Problem Section and Teacher Section
    - Accept itemCount, staggerDelay (default 200ms), threshold (default 0.2)
    - Return containerRef, visibleItems boolean array, and allRevealed boolean
    - Use Intersection Observer with sequential timing
    - _Requirements: 3.2, 10.2_

  - [x] 2.6 Implement `useScrollPosition` and `useMediaQuery` hooks
    - Create `hooks/use-scroll-position.ts` for navigation glass-morphism trigger
    - Create `hooks/use-media-query.ts` for responsive conditional rendering
    - Both SSR-safe with fallback values
    - _Requirements: 2.1, 2.2, 18.4_

- [x] 3. Shared components and content data
  - [x] 3.1 Create shared section components
    - Create `components/shared/section-wrapper.tsx` with common section layout (padding, id, aria-label, semantic `<section>` element)
    - Create `components/shared/animated-text.tsx` for reusable text reveal animations
    - Create `components/shared/device-mockup.tsx` for reusable device frame (rounded corners, drop shadow)
    - Create `components/shared/error-boundary.tsx` wrapping each section with fallback rendering
    - _Requirements: 13.3, 5.4, 14.2, 17.4_

  - [x] 3.2 Create all content data files
    - Create `data/hero.ts` with headline, subheadline, supporting text, CTA content
    - Create `data/navigation.ts` with nav links array
    - Create `data/problem.ts` with 5 text frames
    - Create `data/homi-intro.ts` with tagline and availability sequence
    - Create `data/product-screens.ts` with 4 product screen definitions
    - Create `data/viva-ai.ts` with headline, demonstration states, supporting copy
    - Create `data/adaptive-learning.ts` with 4 learning path stages and headline sequence
    - Create `data/board-coverage.ts` with 3 board cards (NCERT, Gujarat Board, ICSE)
    - Create `data/parent-dashboard.ts` with headline and 5 metrics
    - Create `data/teacher.ts` with headline and 4 sequence items
    - Create `data/proof.ts` with 4 metrics and 3 testimonials
    - Create `data/final-cta.ts` with headline and CTA button content
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.4, 3.3, 4.1, 4.2, 5.2, 6.1, 6.3, 7.3, 8.2, 9.1, 10.1, 10.2, 11.1, 11.4, 12.1, 12.2_

- [x] 4. SEO and metadata utilities
  - [x] 4.1 Create SEO utility functions
    - Create `lib/seo.ts` with `generatePageMetadata()` function enforcing title ≤60 chars, description ≤160 chars
    - Include OpenGraph and Twitter Card metadata generation
    - Create `lib/structured-data.ts` with `generateOrganizationSchema()` and `generateProductSchema()` JSON-LD generators
    - _Requirements: 15.2, 15.4, 15.6_

  - [x] 4.2 Create sitemap and robots configuration
    - Create `app/sitemap.ts` for dynamic sitemap generation
    - Create `app/robots.ts` for robots.txt generation
    - _Requirements: 15.3_

- [x] 5. Layout components
  - [x] 5.1 Implement RootLayout with metadata and providers
    - Create `app/layout.tsx` as Server Component with base metadata (metadataBase, title template, description, OG, Twitter)
    - Include font loading, skip navigation link, global CSS
    - Add structured data (Organization, Product) as JSON-LD script tags
    - Set up semantic HTML structure: skip-nav → nav → main#content → footer
    - _Requirements: 15.1, 15.2, 15.4, 15.5, 17.7, 19.5_

  - [x] 5.2 Implement NavigationBar component
    - Create `components/layout/navigation-bar.tsx` as Client Component
    - Implement fixed positioning with transparent → glass-morphism transition using `useScrollPosition`
    - Render all nav links from `data/navigation.ts`
    - Implement keyboard navigation with visible focus indicators (2px outline, 3:1 contrast)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 13.5, 17.1, 17.2_

  - [x] 5.3 Implement Mobile Menu
    - Create `components/layout/mobile-menu.tsx` as Client Component
    - Show menu toggle below 768px viewport
    - Animate menu open within 300ms
    - Vertical stacked links, keyboard navigable, escape to close
    - Auto-close on route change and resize above 768px
    - _Requirements: 2.6, 2.7, 17.1, 18.4_

  - [x] 5.4 Implement Skip Navigation
    - Create `components/layout/skip-navigation.tsx`
    - Render as first focusable element, visually hidden until focused
    - Link to `#content` main area
    - _Requirements: 17.7_

  - [x] 5.5 Implement Footer
    - Create `components/layout/footer.tsx` as Server Component
    - Include site links, copyright, and proper semantic markup
    - Dark background consistent with design system
    - _Requirements: 13.1, 15.1_

- [x] 6. Checkpoint - Verify shared infrastructure
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Section components (page order)
  - [x] 7.1 Implement Hero Section
    - Create `components/sections/hero-section.tsx`
    - Server-side render headline, subheadline, supporting text for SEO
    - Client boundary for entrance animation (fade + translate within 1s)
    - Render two CTA buttons: primary "Start Learning Free" (indigo/violet), secondary "Watch Homi in Action" (outline)
    - Minimum height 100vh, headline ≥48px
    - Create `components/visuals/hero-visual.tsx` for Question → Understanding → Confidence animated visual
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7_

  - [x] 7.2 Implement Problem Section
    - Create `components/sections/problem-section.tsx` as Client Component
    - Use `useSequentialReveal` hook for 5 text frames
    - Minimum height 100vh per frame for sufficient scroll distance
    - Dark background, light text ≥24px
    - Fallback: display all frames if user scrolls past without triggering
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 7.3 Implement Homi Introduction Section
    - Create `components/sections/homi-intro-section.tsx`
    - Display tagline "A tutor. A mentor. A study partner." at ≥32px
    - Scroll-triggered availability sequence with time-of-day visuals
    - No chat-bubble-only interface or "chatbot" language
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x] 7.4 Implement Product Showcase
    - Create `components/sections/product-showcase.tsx` as Client Component
    - Use `useStickyScroll` hook with 4 screens, total scroll 4× viewport height
    - Crossfade transitions 300-500ms between screens
    - Display screens in device mockup frame using `DeviceMockup` component
    - Progress indicator showing active screen
    - Heading + subtitle appear within 500ms of transition
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

  - [x] 7.5 Implement Viva AI Section
    - Create `components/sections/viva-ai-section.tsx`
    - Fullscreen (100vw × 100vh), dark background, large headline
    - Create `components/visuals/viva-demo.tsx` with 4 states: speaking, listening, confidence score (0-100%), expression analysis
    - Supporting copy: tagline + use-case list
    - Entrance animation sequence ≤2s
    - Visually distinct from adjacent sections
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [x] 7.6 Implement Adaptive Learning Section
    - Create `components/sections/adaptive-learning-section.tsx`
    - Create `components/visuals/learning-path.tsx` with 4 sequential stages (Assessment → Gap Detection → Personalized Path → Mastery Progress)
    - Sequential reveal animation, total ≤4s
    - Headline sequence with "Homi slows down" messaging
    - Reduced motion: display all in final state
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [x] 7.7 Implement Board Coverage Section
    - Create `components/sections/board-coverage-section.tsx`
    - 3 cards (NCERT, Gujarat Board, ICSE) with min-width 280px
    - Dark card styling (#0f0f0f), subtle border, drop shadow
    - Horizontal on desktop (>1024px), vertical on mobile (<768px)
    - Abstract geometric/gradient decorative elements only
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 7.8 Implement Parent Dashboard Section
    - Create `components/sections/parent-dashboard-section.tsx`
    - Headline: "You don't need to sit beside them..."
    - Create `components/visuals/dashboard-mockup.tsx` with 5 metrics (Math↑, Science↓, Weekly Progress↑, Study Streak✓, Learning Confidence↑)
    - Device mockup frame, dark color scheme, ≤3 text annotations
    - Fully visible at 320px without truncation or horizontal scroll
    - Static visual — no interactive controls
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [x] 7.9 Implement Teacher Section
    - Create `components/sections/teacher-section.tsx` as Client Component
    - Headline "Less preparation. More teaching."
    - Use `useSequentialReveal` for 4 items: Lesson Plan Generated, Worksheet Created, Quiz Ready, Assessment Prepared
    - After all visible: "Hours of work. Minutes of effort."
    - Dark background, light text
    - _Requirements: 10.1, 10.2, 10.3, 10.4_

  - [x] 7.10 Implement Proof Section
    - Create `components/sections/proof-section.tsx`
    - 4 metrics at ≥48px font size, ≥24px vertical spacing
    - 3 testimonials (Student, Parent, Teacher) with role labels
    - Metrics above testimonials in visual hierarchy
    - Dark background, light text
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6_

  - [x] 7.11 Implement Final CTA Section
    - Create `components/sections/final-cta-section.tsx`
    - Headline "Tonight's study session could change everything." at ≥48px
    - Single primary button "Start Learning With Homi" linking to signup
    - Dark background, light text, 4.5:1 contrast ratio
    - Only headline + button visible (no images, paragraphs, secondary links)
    - _Requirements: 12.1, 12.2, 12.3, 12.4_

- [x] 8. Checkpoint - Verify all sections render
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Homepage composition and wiring
  - [x] 9.1 Compose HomePage as Server Component
    - Create `app/page.tsx` assembling all 11 sections in order: Hero → Problem → HomiIntro → ProductShowcase → VivaAI → AdaptiveLearning → BoardCoverage → ParentDashboard → Teacher → Proof → FinalCTA
    - Wrap each section in `SectionWrapper` and `SectionErrorBoundary`
    - Pass section IDs for anchor link navigation
    - Ensure single `<h1>` (Hero headline) with sequential h2/h3 hierarchy across all sections
    - _Requirements: 15.1, 15.5, 19.5_

  - [x] 9.2 Implement lazy loading for below-fold sections
    - Use `next/dynamic` for sections below the fold (Problem onwards) with loading skeletons
    - Ensure images below viewport use `loading="lazy"` and images >50KB are lazy loaded
    - Priority loading for hero image/visual and above-fold fonts
    - _Requirements: 16.1, 16.4, 16.5_

- [x] 10. Responsive design and accessibility pass
  - [x] 10.1 Implement responsive adaptations
    - Audit all components for proper behavior at 320px, 768px, 1024px, 1440px, 2560px
    - Ensure no horizontal overflow at any width
    - Ensure all touch targets ≥44×44px below 768px
    - Simplify/disable sticky-scroll and complex animations on mobile
    - Maintain body text ≥16px at all breakpoints
    - _Requirements: 18.1, 18.2, 18.3, 18.4, 18.5_

  - [x] 10.2 Implement accessibility compliance
    - Add ARIA labels and roles to all interactive/landmark elements (WAI-ARIA 1.2)
    - Ensure all meaningful images have alt text ≤150 chars; decorative images have empty alt
    - Verify focus management: Tab/Shift+Tab order, Enter/Space activation, no focus traps
    - Verify reduced motion disables all non-essential animations (opacity fade only permitted)
    - Add live regions for dynamic content announcements
    - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5, 17.6_

- [x] 11. Checkpoint - Full integration verification
  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Testing
  - [x] 12.1 Write unit tests for custom hooks
    - Test `useReducedMotion` returns correct boolean for media query states
    - Test `useScrollAnimation` returns proper animation props and respects reduced motion
    - Test `useSequentialReveal` reveals items in order with correct timing
    - Test `useStickyScroll` returns correct activeIndex based on scroll progress
    - _Requirements: 14.2, 14.5_

  - [x] 12.2 Write unit tests for section components
    - Test each section renders all required text content matching data file constants
    - Test Hero renders headline, subheadline, supporting text, both CTAs
    - Test Problem Section renders all 5 frames
    - Test Product Showcase renders all 4 screens with headings and subtitles
    - Test Proof Section renders 4 metrics and 3 testimonials with role labels
    - Test NavigationBar renders all links and handles keyboard focus
    - _Requirements: 1.1, 1.2, 1.4, 3.3, 5.2, 11.1, 11.4, 2.4, 2.5_

  - [x] 12.3 Write unit tests for SEO utilities
    - Test `generatePageMetadata` enforces title ≤60 chars, description ≤160 chars
    - Test OG and Twitter Card tags are included in output
    - Test structured data generators produce valid schema.org JSON-LD
    - _Requirements: 15.2, 15.4, 15.6_

  - [x] 12.4 Write integration tests with Playwright
    - Test all 11 sections render in correct order on homepage
    - Test navigation links work (anchor links scroll, page links navigate)
    - Test mobile menu open/close at 768px viewport
    - Test keyboard navigation flow through entire page
    - Test no horizontal overflow at 320px, 768px, 1024px, 1440px, 2560px breakpoints
    - _Requirements: 15.1, 18.1, 2.6, 2.7, 17.1_

  - [x] 12.5 Write accessibility tests
    - Run axe-core automated audit on full homepage via Playwright
    - Verify heading hierarchy (single h1, sequential levels)
    - Verify all interactive elements have visible focus indicators
    - Verify skip navigation link functions correctly
    - _Requirements: 15.7, 17.2, 17.7_

  - [x] 12.6 Configure Lighthouse CI for performance budgets
    - Create `lighthouserc.js` with performance budgets: LCP <2.5s, CLS <0.1, INP <200ms
    - Set score thresholds: Performance ≥95, SEO ≥100, Accessibility ≥95, Best Practices ≥100
    - Add Lighthouse CI script to package.json
    - _Requirements: 15.7, 16.1, 16.2, 16.3, 16.7_

- [x] 13. Final checkpoint - Complete verification
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- No property-based tests are included because this is a marketing website with deterministic static content rendering — correctness is validated through example-based unit tests, accessibility audits, and performance budgets
- All section components follow the same pattern: Server Component wrapper with Client Component animation layer
- Content is sourced from co-located TypeScript data files for type safety

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4", "1.5"] },
    { "id": 2, "tasks": ["2.1", "2.2", "2.6"] },
    { "id": 3, "tasks": ["2.3", "2.4", "2.5", "3.2"] },
    { "id": 4, "tasks": ["3.1", "4.1", "4.2"] },
    { "id": 5, "tasks": ["5.1", "5.4", "5.5"] },
    { "id": 6, "tasks": ["5.2", "5.3"] },
    { "id": 7, "tasks": ["7.1", "7.2", "7.3"] },
    { "id": 8, "tasks": ["7.4", "7.5", "7.6"] },
    { "id": 9, "tasks": ["7.7", "7.8", "7.9"] },
    { "id": 10, "tasks": ["7.10", "7.11"] },
    { "id": 11, "tasks": ["9.1"] },
    { "id": 12, "tasks": ["9.2", "10.1", "10.2"] },
    { "id": 13, "tasks": ["12.1", "12.2", "12.3"] },
    { "id": 14, "tasks": ["12.4", "12.5", "12.6"] }
  ]
}
```
