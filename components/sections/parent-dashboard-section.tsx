"use client";

import { parentDashboardContent } from "@/data/parent-dashboard";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText } from "@/components/shared/animated-text";
import { DashboardMockup } from "@/components/visuals/dashboard-mockup";

/**
 * ParentDashboardSection
 *
 * Showcases the parent dashboard feature with an emotional headline
 * and a static device mockup displaying child progress metrics.
 *
 * Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5
 */
export function ParentDashboardSection() {
  return (
    <SectionWrapper id="parent-dashboard" ariaLabel="Parent Dashboard">
      <div className="flex flex-col items-center gap-12 text-center">
        {/* Headline */}
        <AnimatedText className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
            {parentDashboardContent.headline}
          </h2>
        </AnimatedText>

        {/* Dashboard visual */}
        <AnimatedText animationOptions={{ delay: 200 }}>
          <DashboardMockup />
        </AnimatedText>
      </div>
    </SectionWrapper>
  );
}
