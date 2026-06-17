import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionErrorBoundary } from "@/components/shared/error-boundary";
import { Footer } from "@/components/layout/footer";

// ---------------------------------------------------------------------------
// Below-fold sections: lazy-loaded via next/dynamic for code-splitting.
// SSR remains enabled (default) so HTML renders server-side for SEO, but the
// client JS bundle is split into separate chunks loaded on demand.
// Loading skeletons prevent CLS by reserving approximate section height.
// Validates: Requirements 16.1, 16.4, 16.5
// ---------------------------------------------------------------------------

const ProblemSection = dynamic(
  () =>
    import("@/components/sections/problem-section").then((m) => m.ProblemSection),
  { loading: () => <div className="min-h-screen" aria-hidden="true" /> }
);

const HomiIntroSection = dynamic(
  () =>
    import("@/components/sections/homi-intro-section").then(
      (m) => m.HomiIntroSection
    ),
  { loading: () => <div className="min-h-[80vh]" aria-hidden="true" /> }
);

const ProductShowcase = dynamic(
  () =>
    import("@/components/sections/product-showcase").then(
      (m) => m.ProductShowcase
    ),
  { loading: () => <div className="min-h-[200vh]" aria-hidden="true" /> }
);

const VivaAISection = dynamic(
  () =>
    import("@/components/sections/viva-ai-section").then(
      (m) => m.VivaAISection
    ),
  { loading: () => <div className="min-h-screen" aria-hidden="true" /> }
);

const AdaptiveLearningSection = dynamic(
  () =>
    import("@/components/sections/adaptive-learning-section").then(
      (m) => m.AdaptiveLearningSection
    ),
  { loading: () => <div className="min-h-screen" aria-hidden="true" /> }
);

const BoardCoverageSection = dynamic(
  () =>
    import("@/components/sections/board-coverage-section").then(
      (m) => m.BoardCoverageSection
    ),
  { loading: () => <div className="min-h-[80vh]" aria-hidden="true" /> }
);

const ParentDashboardSection = dynamic(
  () =>
    import("@/components/sections/parent-dashboard-section").then(
      (m) => m.ParentDashboardSection
    ),
  { loading: () => <div className="min-h-screen" aria-hidden="true" /> }
);

const TeacherSection = dynamic(
  () =>
    import("@/components/sections/teacher-section").then(
      (m) => m.TeacherSection
    ),
  { loading: () => <div className="min-h-screen" aria-hidden="true" /> }
);

const ProofSection = dynamic(
  () =>
    import("@/components/sections/proof-section").then((m) => m.ProofSection),
  { loading: () => <div className="min-h-[60vh]" aria-hidden="true" /> }
);

const FinalCTASection = dynamic(
  () =>
    import("@/components/sections/final-cta-section").then(
      (m) => m.FinalCTASection
    ),
  { loading: () => <div className="min-h-[50vh]" aria-hidden="true" /> }
);

/**
 * HomePage — Server Component composing all 11 marketing sections.
 *
 * HeroSection is statically imported (above the fold, renders immediately).
 * All below-fold sections are lazy-loaded via next/dynamic for bundle
 * splitting. SSR is kept enabled so SEO content is pre-rendered; only the
 * client JS is deferred until the chunk is needed.
 *
 * Each section is wrapped in a SectionErrorBoundary so a rendering
 * failure in one section does not crash the entire page. The layout
 * already provides the <main> landmark — no extra wrapper needed here.
 *
 * Heading hierarchy: single <h1> in HeroSection, sequential <h2>/<h3>
 * across remaining sections.
 *
 * Validates: Requirements 15.1, 15.5, 16.1, 16.4, 16.5, 19.5
 */
export default function HomePage() {
  return (
    <>
      <SectionErrorBoundary sectionName="Hero">
        <HeroSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Problem">
        <ProblemSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="HomiIntro">
        <HomiIntroSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="ProductShowcase">
        <ProductShowcase />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="VivaAI">
        <VivaAISection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="AdaptiveLearning">
        <AdaptiveLearningSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="BoardCoverage">
        <BoardCoverageSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="ParentDashboard">
        <ParentDashboardSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Teacher">
        <TeacherSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Proof">
        <ProofSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FinalCTA">
        <FinalCTASection />
      </SectionErrorBoundary>

      <Footer />
    </>
  );
}
