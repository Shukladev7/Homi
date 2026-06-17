import { metrics, testimonials } from "@/data/proof";
import { SectionWrapper } from "@/components/shared/section-wrapper";

/**
 * ProofSection
 *
 * Displays 4 key metrics at prominent font sizing followed by 3 user testimonials
 * (Student, Parent, Teacher). Metrics appear above testimonials in visual hierarchy.
 * Dark background (#050505), light text throughout.
 *
 * Validates: Requirements 11.1, 11.2, 11.3, 11.4, 11.5, 11.6
 */
export function ProofSection() {
  return (
    <SectionWrapper
      id="proof"
      ariaLabel="Proof and Testimonials"
      className="bg-[#050505]"
    >
      {/* Section heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-12 md:mb-16">
        The numbers speak.
      </h2>

      {/* Metrics section — displayed above testimonials (Req 11.3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-20">
        {metrics.map((metric) => (
          <div
            key={metric.value}
            className="flex flex-col items-center justify-center text-center gap-2 py-6"
          >
            {/* Metric value at ≥48px font size (Req 11.2) */}
            <span className="text-5xl md:text-6xl font-bold text-white leading-tight">
              {metric.value}
            </span>
            {metric.label && (
              <span className="text-base text-[#a1a1aa]">{metric.label}</span>
            )}
          </div>
        ))}
      </div>

      {/* Testimonials section — below metrics (Req 11.3, 11.4, 11.5) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.role}
            className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8"
          >
            {/* Quote text */}
            <blockquote className="text-white/90 text-lg leading-relaxed mb-6">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            {/* Role label (Req 11.5) */}
            <p className="text-sm font-medium text-indigo-400">
              — {testimonial.role}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
