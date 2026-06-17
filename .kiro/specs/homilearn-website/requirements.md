# Requirements Document

## Introduction

HomiLearn is a premium marketing website for an AI-powered learning platform targeting students in Classes VI–XII. The website serves as a cinematic, product-first storytelling experience that communicates the value of HOMI — an AI learning companion supporting NCERT, Gujarat Board, and ICSE curricula. The site must feel like an interactive product film, blending the design sensibilities of Apple, Linear, Raycast, and Stripe into a dark-first, emotionally resonant experience built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui.

## Glossary

- **Website**: The HomiLearn marketing website application
- **Hero_Section**: The fullscreen introductory section at the top of the homepage
- **Navigation_Bar**: The sticky top navigation bar with glass-morphism effect
- **Product_Showcase**: The sticky-scroll section demonstrating four core product screens
- **Viva_AI_Section**: The dedicated section showcasing the Viva AI oral assessment feature
- **Adaptive_Learning_Section**: The section visualizing the personalized learning path
- **Board_Coverage_Section**: The section displaying supported educational boards
- **Parent_Dashboard_Section**: The section targeting parents with progress metrics
- **Teacher_Section**: The section targeting teachers with workflow automation visuals
- **Proof_Section**: The section displaying metrics and testimonials
- **Final_CTA_Section**: The closing call-to-action section
- **Problem_Section**: The scroll-triggered storytelling section about student struggles
- **Homi_Introduction_Section**: The section explaining what Homi is as a learning companion
- **Animation_System**: The Framer Motion-based animation layer used across the website
- **SEO_System**: The metadata, structured data, and crawlability infrastructure
- **Visitor**: A person browsing the HomiLearn marketing website
- **LCP**: Largest Contentful Paint, a Core Web Vital measuring loading performance
- **CLS**: Cumulative Layout Shift, a Core Web Vital measuring visual stability
- **INP**: Interaction to Next Paint, a Core Web Vital measuring responsiveness

## Requirements

### Requirement 1: Hero Section

**User Story:** As a visitor, I want to immediately understand what HomiLearn offers when I land on the homepage, so that I can decide within seconds whether the product is relevant to me.

#### Acceptance Criteria

1. THE Hero_Section SHALL render as a fullscreen section with a minimum height of 100vh and the headline "Learning that knows your child." displayed at a minimum font size of 48px
2. THE Hero_Section SHALL display the subheadline "Every question. Every chapter. Every breakthrough." positioned below the headline
3. THE Hero_Section SHALL display supporting text: "An AI learning companion for Classes VI–XII. Built for NCERT, Gujarat Board and ICSE."
4. THE Hero_Section SHALL display two call-to-action buttons: "Start Learning Free" (primary, with indigo/violet accent background) and "Watch Homi in Action" (secondary, with transparent or outline style)
5. THE Hero_Section SHALL display an animated visual representing the flow from Question to Understanding to Confidence using Framer Motion entrance animations
6. WHEN the Hero_Section loads, THE Animation_System SHALL complete the hero visual entrance animation within 1 second of the page becoming interactive
7. THE Hero_Section SHALL render headline and supporting text as server-side HTML for search engine crawlability

### Requirement 2: Navigation Bar

**User Story:** As a visitor, I want persistent access to all major sections and pages, so that I can navigate the website without scrolling back to the top.

#### Acceptance Criteria

1. THE Navigation_Bar SHALL remain fixed at the top of the viewport during scroll with a transparent background when the page is at the top
2. WHEN the visitor scrolls past the Hero_Section, THE Navigation_Bar SHALL apply a glass-morphism background effect with a semi-transparent backdrop blur
3. WHEN the visitor scrolls back above the Hero_Section, THE Navigation_Bar SHALL revert to a fully transparent background
4. THE Navigation_Bar SHALL contain links to: Home, Meet Homi, Students, Parents, Teachers, Schools, Pricing, Resources, About, and Contact
5. THE Navigation_Bar SHALL be navigable via keyboard such that all interactive elements are reachable using the Tab key in logical left-to-right order with focus indicators that have a minimum contrast ratio of 3:1 against adjacent colors
6. WHEN the viewport width is below 768px, THE Navigation_Bar SHALL collapse into a mobile menu toggle button
7. WHEN the visitor activates the mobile menu toggle, THE Navigation_Bar SHALL display all navigation links in a vertically stacked menu within 300ms

### Requirement 3: Problem Section

**User Story:** As a visitor, I want to emotionally connect with the problem HomiLearn solves, so that I understand why the product exists.

#### Acceptance Criteria

1. THE Problem_Section SHALL occupy a minimum height of 100vh per text frame, providing sufficient scroll distance to trigger all 5 sequential frame reveals
2. WHEN the visitor scrolls into the Problem_Section, THE Animation_System SHALL reveal 5 text frames one at a time in fixed order, where each subsequent frame becomes visible only after the previous frame has fully appeared
3. THE Problem_Section SHALL present the following text frames in order: Frame 1: "Some children ask questions." Frame 2: "Some stay silent." Frame 3: "The silent ones fall behind." Frame 4: "Not because they can't learn. Because they don't always get the help they need when they need it." Frame 5: "Homi never gets tired. Never judges. Never rushes."
4. THE Problem_Section SHALL display text using a dark background with light-colored typography sized at a minimum of 24px for readability
5. IF the visitor scrolls past the Problem_Section without triggering all frames, THEN THE Animation_System SHALL display all 5 text frames in their final visible state

### Requirement 4: Homi Introduction Section

**User Story:** As a visitor, I want to understand what Homi is at a glance, so that I can distinguish it from generic chatbots.

#### Acceptance Criteria

1. THE Homi_Introduction_Section SHALL display the tagline "A tutor. A mentor. A study partner." at a minimum font size of 32px
2. THE Homi_Introduction_Section SHALL display a scroll-triggered sequence showing: "Available before school. Available after dinner. Available before every exam." followed by "7 AM. 11 PM. Anytime in between."
3. THE Homi_Introduction_Section SHALL present visual representations of students using Homi at different times of day: Morning, Afternoon, Night, and Exam preparation
4. THE Homi_Introduction_Section SHALL NOT use the word "chatbot" or present Homi with a chat-bubble-only interface, instead using imagery and language that conveys a learning companion relationship

### Requirement 5: Product Showcase

**User Story:** As a visitor, I want to see the product in action through realistic UI demonstrations, so that I understand the learning experience before signing up.

#### Acceptance Criteria

1. THE Product_Showcase SHALL use a sticky-scroll interaction pattern where the section remains pinned to the viewport for a total scroll distance equivalent to four viewport heights, with one viewport height of scroll allocated per screen transition
2. THE Product_Showcase SHALL display four sequential screens: "Ask anything" (natural language input), "Learn your way" (adaptive explanations), "Practice until it clicks" (question generation and mastery progression), and "Know you're improving" (progress dashboard)
3. WHEN the visitor scrolls through the Product_Showcase, THE Animation_System SHALL transition between the four screens using crossfade animations lasting between 300ms and 500ms with an ease timing function
4. THE Product_Showcase SHALL display product screens within a device mockup frame featuring rounded corners and a subtle drop shadow
5. WHILE a screen is active in the Product_Showcase, THE Product_Showcase SHALL visually indicate the currently active screen via a progress indicator distinguishing it from the remaining inactive screens
6. WHEN a screen becomes active in the Product_Showcase, THE Product_Showcase SHALL display a heading and a descriptive subtitle for that screen within 500ms of the transition completing

### Requirement 6: Viva AI Section

**User Story:** As a visitor, I want to understand the Viva AI oral assessment feature, so that I can see how HomiLearn goes beyond text-based learning.

#### Acceptance Criteria

1. THE Viva_AI_Section SHALL occupy a fullscreen section (100% viewport width and height) with a dark background and the headline "Knowing the answer isn't enough. Can you explain it?" displayed in large-scale typography
2. THE Viva_AI_Section SHALL display a demonstration visual depicting four identifiable states: a student speaking, the AI in a listening state, a real-time confidence score shown as a numeric percentage (0–100%), and an expression analysis indicator
3. THE Viva_AI_Section SHALL present supporting copy below the demonstration visual consisting of the tagline "Speak clearly. Think clearly. Perform confidently." followed by the use-case list "Before every viva. Before every presentation. Before every interview."
4. WHEN the Viva_AI_Section enters the viewport, THE Animation_System SHALL animate its elements into view using entrance animations with a total sequence duration of no more than 2 seconds
5. THE Viva_AI_Section SHALL be visually distinct from adjacent sections by using a contrasting dark colour scheme, at least 1.5× the base font size for its headline, and fullscreen layout not shared by surrounding content sections

### Requirement 7: Adaptive Learning Section

**User Story:** As a visitor, I want to see how HomiLearn personalizes learning paths, so that I trust the AI adapts to individual student needs.

#### Acceptance Criteria

1. THE Adaptive_Learning_Section SHALL display a learning path visualization showing four stages in sequential order: Assessment, Gap Detection, Personalized Path, and Mastery Progress
2. WHEN the visitor scrolls into the Adaptive_Learning_Section, THE Animation_System SHALL animate the path visualization by revealing each of the four stages sequentially, where each stage begins animating only after the previous stage's animation completes, with the total animation completing within 4 seconds
3. THE Adaptive_Learning_Section SHALL display a headline sequence presenting: "Most platforms keep moving. Even when the student isn't ready." followed by "Homi slows down." then "Finds the gap. Fixes the gap. Then moves forward."
4. IF the visitor's system indicates a preference for reduced motion, THEN THE Animation_System SHALL display all four stages and headline content in their final completed state without animated transitions

### Requirement 8: Board Coverage Section

**User Story:** As a visitor, I want to confirm that HomiLearn supports my child's educational board, so that I know the content is curriculum-aligned.

#### Acceptance Criteria

1. THE Board_Coverage_Section SHALL display three large cards with a minimum width of 280px each, styled with a dark background (#0f0f0f), subtle border, and drop shadow
2. THE Board_Coverage_Section SHALL display Card 1 with title "NCERT" and tagline "Every chapter. Every subject.", Card 2 with title "Gujarat Board" and tagline "Built for local learners.", and Card 3 with title "ICSE" and tagline "Depth where it matters."
3. THE Board_Coverage_Section SHALL arrange cards horizontally on desktop viewports (above 1024px) and stack them vertically on mobile viewports (below 768px)
4. THE Board_Coverage_Section SHALL NOT use cartoon or childish illustrations on any card, using only abstract geometric or gradient decorative elements

### Requirement 9: Parent Dashboard Section

**User Story:** As a parent, I want to see how I can monitor my child's progress, so that I feel confident in the platform without needing to supervise every session.

#### Acceptance Criteria

1. THE Parent_Dashboard_Section SHALL display the headline text "You don't need to sit beside them. You'll still know how they're doing."
2. THE Parent_Dashboard_Section SHALL display a dashboard UI mockup within an elegant device mockup frame showing exactly five progress metrics: Math (with upward trend indicator), Science (with downward trend indicator), Weekly Progress (with upward trend indicator), Study Streak (with checkmark indicator), and Learning Confidence (with upward trend indicator)
3. THE Parent_Dashboard_Section SHALL render the dashboard UI mockup using a dark-first color scheme with no more than 3 minimal text annotations overlaid on the mockup
4. IF the viewport width is 320px or greater, THEN THE Parent_Dashboard_Section SHALL display the device mockup fully visible without horizontal scrolling and without any metric label being truncated
5. THE Parent_Dashboard_Section SHALL present the progress metrics and device mockup without interactive controls, serving as a static visual demonstration of parental oversight capabilities

### Requirement 10: Teacher Section

**User Story:** As a teacher, I want to understand how HomiLearn reduces my preparation workload, so that I can evaluate adopting the platform.

#### Acceptance Criteria

1. THE Teacher_Section SHALL display the headline "Less preparation. More teaching."
2. THE Teacher_Section SHALL display the following four items in sequential order: "Lesson Plan Generated", "Worksheet Created", "Quiz Ready", "Assessment Prepared", revealing each item one at a time through animation before all four are visible
3. WHEN all four sequence items are visible, THE Teacher_Section SHALL display the comparative statement "Hours of work. Minutes of effort."
4. THE Teacher_Section SHALL render with a dark background and light text consistent with the overall design system

### Requirement 11: Proof Section

**User Story:** As a visitor, I want to see evidence of HomiLearn's impact, so that I trust the platform before committing.

#### Acceptance Criteria

1. THE Proof_Section SHALL display exactly four key metrics: "3 Boards", "24/7", "100,000+ Questions Answered", and "Thousands of Study Sessions"
2. THE Proof_Section SHALL render each metric value in a font size of at least 48px with a minimum of 24px vertical spacing between metric items
3. THE Proof_Section SHALL display the metrics section above the testimonials section in the visual hierarchy
4. THE Proof_Section SHALL display exactly three user testimonials, one each from a Student perspective, a Parent perspective, and a Teacher perspective
5. THE Proof_Section SHALL display each testimonial with the author's role label (Student, Parent, or Teacher) and testimonial text
6. THE Proof_Section SHALL use a dark background color with light-colored text for the section container

### Requirement 12: Final Call-to-Action Section

**User Story:** As a visitor who has scrolled through the entire page, I want a compelling closing prompt, so that I am motivated to start using the product.

#### Acceptance Criteria

1. THE Final_CTA_Section SHALL display the headline "Tonight's study session could change everything." with a minimum font size of 48px
2. THE Final_CTA_Section SHALL display a primary action button labeled "Start Learning With Homi" that navigates the user to the product sign-up or onboarding entry point when clicked
3. THE Final_CTA_Section SHALL use a dark background with light-colored text, ensuring a minimum contrast ratio of 4.5:1 between text and background
4. THE Final_CTA_Section SHALL contain only the headline and the primary action button as visible content elements, with no additional images, paragraphs, or secondary links

### Requirement 13: Visual Design System

**User Story:** As a visitor, I want the website to feel premium and trustworthy, so that I associate HomiLearn with quality education technology.

#### Acceptance Criteria

1. THE Website SHALL use a dark-first color palette with background color #050505, secondary background #0f0f0f, primary text #ffffff, muted text #a1a1aa, and accent colors in the indigo/violet spectrum limited to interactive elements, key CTAs, and highlighted keywords only
2. THE Website SHALL use a typographic hierarchy where hero headings are at least 48px, section headings at least 32px, and body text at least 16px, with heading text limited to no more than 12 words per line and body sentences limited to no more than 25 words
3. THE Website SHALL maintain a minimum of 80px vertical spacing between major sections and a minimum of 32px spacing between content blocks within a section
4. THE Website SHALL avoid cartoon education visuals, generic illustrations, stock photos, and childish design elements, using only product screenshots, device mockups, or abstract geometric/gradient visuals
5. THE Website SHALL apply glassmorphism effects (background blur with semi-transparent fills) only on overlays, modals, and floating navigation elements that appear above other content
6. THE Website SHALL ensure all text meets WCAG 2.1 AA contrast ratio requirements with a minimum contrast ratio of 4.5:1 for body text and 3:1 for large text against their respective background colors

### Requirement 14: Animation and Motion Design

**User Story:** As a visitor, I want subtle and purposeful animations throughout the website, so that the experience feels cinematic without being distracting.

#### Acceptance Criteria

1. THE Animation_System SHALL use Framer Motion for all page animations
2. WHEN a section enters the viewport by at least 20% of its height, THE Animation_System SHALL reveal the section content with a fade and translate animation completing within 300ms to 700ms using an ease-out timing function
3. THE Animation_System SHALL limit each animation to one of the following purposes: drawing the user's eye to a call-to-action, indicating a state change, or providing spatial context during navigation transitions
4. WHILE any animation is active, THE Animation_System SHALL maintain a frame rate of at least 60fps on devices with at least 4GB RAM and a mid-tier GPU
5. IF the user's operating system has the prefers-reduced-motion accessibility setting enabled, THEN THE Animation_System SHALL disable all motion animations and display content in its final state without transition
6. THE Animation_System SHALL ensure no individual animation exceeds a duration of 1000ms and no combined animation sequence exceeds 1500ms from first movement to final resting state

### Requirement 15: Search Engine Optimization

**User Story:** As a marketing stakeholder, I want the website to achieve maximum search engine visibility, so that organic traffic drives user acquisition.

#### Acceptance Criteria

1. THE SEO_System SHALL generate semantic HTML with proper heading hierarchy (single h1 per page, sequential heading levels without skipping levels)
2. THE SEO_System SHALL include OpenGraph metadata (og:title, og:description, og:image, og:url, og:type) and Twitter Card metadata (twitter:card, twitter:title, twitter:description, twitter:image) on all pages
3. THE SEO_System SHALL generate a sitemap.xml containing all publicly accessible pages and a robots.txt at the root domain
4. THE SEO_System SHALL include schema.org structured data for the organization and product that passes validation with zero errors
5. THE Website SHALL render all critical content (headings, body text, navigation links, and calls-to-action) as server-side HTML rather than client-side rendered or image-embedded text
6. THE SEO_System SHALL include a unique meta title (maximum 60 characters) and meta description (maximum 160 characters) on every page
7. WHEN the Lighthouse audit tool is run against any page, THE Website SHALL achieve a minimum SEO score of 100, Accessibility score of 95, Performance score of 95, and Best Practices score of 100

### Requirement 16: Web Performance

**User Story:** As a visitor, I want the website to load quickly and respond instantly, so that the premium experience is not undermined by sluggishness.

#### Acceptance Criteria

1. THE Website SHALL achieve a Largest Contentful Paint below 2.5 seconds on a simulated 4G connection (9 Mbps downlink, 150ms RTT)
2. THE Website SHALL achieve a Cumulative Layout Shift below 0.1
3. THE Website SHALL achieve an Interaction to Next Paint below 200 milliseconds
4. THE Website SHALL lazy-load images and visual assets larger than 50 KB that are positioned below the initial viewport
5. THE Website SHALL preload fonts used in above-the-fold content and assets required for the initial viewport render
6. THE Website SHALL maintain a frame rate of at least 60 frames per second during animations
7. THE Website SHALL achieve an overall Lighthouse Performance score of 95 or above on mobile and desktop audits

### Requirement 17: Accessibility

**User Story:** As a visitor using assistive technology, I want the website to be fully accessible, so that I can navigate and understand all content regardless of ability.

#### Acceptance Criteria

1. THE Website SHALL support keyboard navigation where all interactive elements are reachable via Tab and Shift+Tab in logical DOM order, operable via Enter, Space, or Arrow keys as appropriate to the element type, and focus is never trapped in any component without a documented escape mechanism
2. THE Website SHALL display a visible focus indicator on all interactive elements with a minimum 2px outline or equivalent visual indicator that maintains at least a 3:1 contrast ratio against adjacent colors
3. THE Website SHALL maintain a minimum contrast ratio of 4.5:1 for body text (below 18pt regular or 14pt bold) and 3:1 for large text (18pt regular or 14pt bold and above) against background colors, including muted or secondary text
4. THE Website SHALL include ARIA labels and roles conforming to WAI-ARIA 1.2 specification for all interactive and landmark elements, and announce dynamic content changes to screen readers using appropriate live regions
5. THE Website SHALL ensure all meaningful images and visual content have alt text of no more than 150 characters conveying the content's purpose, and decorative images are marked with an empty alt attribute
6. IF the user has enabled prefers-reduced-motion, THEN THE Website SHALL remove all non-essential animations and transitions, permitting only opacity-based fade transitions
7. THE Website SHALL provide a skip-navigation link as the first focusable element on each page, allowing keyboard users to bypass repeated navigation blocks and move directly to the main content area

### Requirement 18: Responsive Design

**User Story:** As a visitor on any device, I want the website to adapt gracefully to my screen size, so that the experience remains premium on mobile, tablet, and desktop.

#### Acceptance Criteria

1. THE Website SHALL render without horizontal overflow, content overlap, or text truncation across viewport widths from 320px to 2560px
2. THE Website SHALL adapt layout, typography scale, and spacing for mobile (below 768px), tablet (768px–1024px), and desktop (above 1024px) breakpoints
3. WHILE the viewport width is below 768px, THE Website SHALL ensure all interactive elements have a minimum touch target size of 44x44 pixels
4. WHILE the viewport width is below 768px, THE Website SHALL collapse the navigation into a mobile menu and replace scroll-triggered animations and sticky-scroll interactions with static or simplified alternatives that remain viewable without horizontal scrolling
5. THE Website SHALL maintain minimum body text size of 16px and minimum contrast ratio of 4.5:1 at all breakpoints so that content remains readable without user-initiated zooming

### Requirement 19: Technology Stack

**User Story:** As a developer, I want a modern and maintainable technology foundation, so that the website can be built efficiently and extended over time.

#### Acceptance Criteria

1. THE Website SHALL be built using Next.js (version 14 or later) with TypeScript strict mode enabled as the application framework
2. THE Website SHALL use Tailwind CSS (version 3.4 or later) for styling with a centralized theme configuration
3. THE Website SHALL use Framer Motion (version 11 or later) for animations
4. THE Website SHALL use shadcn/ui as the component library foundation with components customized to match the dark-first design system
5. THE Website SHALL use the Next.js App Router for routing and page structure with server-side rendering enabled for all content pages
