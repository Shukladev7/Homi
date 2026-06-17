/**
 * Skip Navigation Link
 *
 * Provides keyboard users a way to bypass repeated navigation blocks
 * and jump directly to the main content area.
 * Requirement 17.7: First focusable element on each page.
 */
export function SkipNavigation() {
  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-md focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-black"
    >
      Skip to main content
    </a>
  );
}
