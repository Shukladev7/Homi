import { boardCards } from "@/data/board-coverage";
import { SectionWrapper } from "@/components/shared/section-wrapper";

/**
 * BoardCoverageSection
 *
 * Displays 3 board cards (NCERT, Gujarat Board, ICSE) in a responsive grid.
 * Horizontal layout on desktop (>1024px), vertical stack on mobile (<768px).
 * Each card features dark styling with abstract geometric/gradient decorative elements.
 *
 * Validates: Requirements 8.1, 8.2, 8.3, 8.4
 */

/** Abstract decorative gradient orbs — one per card with unique color treatment */
const decorativeElements: React.ReactNode[] = [
  // NCERT — indigo radial glow
  <div
    key="ncert-decor"
    aria-hidden="true"
    className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/10 blur-2xl pointer-events-none"
  />,
  // Gujarat Board — teal/emerald radial glow
  <div
    key="gujarat-decor"
    aria-hidden="true"
    className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 blur-2xl pointer-events-none"
  />,
  // ICSE — violet/purple radial glow
  <div
    key="icse-decor"
    aria-hidden="true"
    className="absolute -top-4 -left-8 w-36 h-36 rounded-full bg-gradient-to-bl from-violet-500/20 to-purple-500/10 blur-2xl pointer-events-none"
  />,
];

export function BoardCoverageSection() {
  return (
    <SectionWrapper id="board-coverage" ariaLabel="Board Coverage">
      {/* Section heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-12 md:mb-16">
        Built for your board.
      </h2>

      {/* Card grid: 3-col on desktop, stack on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {boardCards.map((card, index) => (
          <div
            key={card.title}
            className="relative bg-[#0f0f0f] border border-white/10 rounded-xl shadow-lg p-8 md:p-10 overflow-hidden"
          >
            {/* Abstract decorative element */}
            {decorativeElements[index]}

            {/* Card content */}
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {card.title}
              </h3>
              <p className="text-base text-[#a1a1aa]">{card.tagline}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
