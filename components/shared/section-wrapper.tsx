import { cn } from "@/lib/utils";

export interface SectionWrapperProps {
  id: string;
  ariaLabel: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared section layout wrapper providing consistent spacing,
 * semantic HTML, and accessibility attributes across all homepage sections.
 */
export function SectionWrapper({
  id,
  ariaLabel,
  className,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "w-full py-[var(--spacing-section-gap)] px-4 sm:px-6 lg:px-8",
        "max-w-7xl mx-auto",
        "overflow-hidden",
        className
      )}
    >
      {children}
    </section>
  );
}
