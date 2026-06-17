import { finalCTAContent } from "@/data/final-cta";
import { Button } from "@/components/ui/button";

/**
 * FinalCTASection — closing call-to-action with dark background.
 *
 * Only headline + primary button visible. No images, paragraphs,
 * or secondary links. White text (#ffffff) on dark bg (#050505)
 * exceeds 4.5:1 contrast ratio.
 *
 * Validates: Requirements 12.1, 12.2, 12.3, 12.4
 */
export function FinalCTASection() {
  return (
    <section
      id="final-cta"
      aria-label="Call to Action"
      className="w-full bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
        <h2
          className="text-[length:var(--font-size-hero-heading)] leading-[var(--line-height-hero-heading)] font-bold tracking-tight text-white"
        >
          {finalCTAContent.headline}
        </h2>

        <Button
          variant="gradient"
          size="xl"
          className="mt-10"
          render={<a href={finalCTAContent.cta.href} />}
        >
          {finalCTAContent.cta.label}
        </Button>
      </div>
    </section>
  );
}
