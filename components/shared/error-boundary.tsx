"use client";

import React from "react";

export interface SectionErrorBoundaryProps {
  children: React.ReactNode;
  /** Custom fallback UI rendered on error. Defaults to an empty container. */
  fallback?: React.ReactNode;
  /** Section name used for error logging and debugging */
  sectionName: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Error boundary that wraps individual homepage sections to prevent
 * a rendering failure in one section from crashing the entire page.
 *
 * On error, renders a fallback (defaults to an appropriately-sized
 * empty container to prevent layout shift) and logs the error with
 * the section name for debugging.
 */
export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error(
      `[SectionErrorBoundary] Error in "${this.props.sectionName}":`,
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback: empty container matching section height to prevent layout shift
      return (
        <div
          className="w-full py-[var(--spacing-section-gap)]"
          role="alert"
          aria-label={`${this.props.sectionName} section failed to load`}
        />
      );
    }

    return this.props.children;
  }
}
