import { DeviceMockup } from "@/components/shared/device-mockup";
import { parentDashboardContent } from "@/data/parent-dashboard";
import { cn } from "@/lib/utils";

/**
 * DashboardMockup
 *
 * Static visual rendering a parent dashboard UI inside a device frame.
 * Displays 5 metrics with indicators and mini progress bars.
 * Dark color scheme (#0f0f0f background), ≤3 text annotations,
 * fully visible at 320px without truncation or horizontal scroll.
 *
 * Server Component — no interactive controls.
 *
 * Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5
 */
export function DashboardMockup() {
  const { metrics } = parentDashboardContent;

  return (
    <DeviceMockup
      className="w-full max-w-[280px] sm:max-w-xs mx-auto"
      aspectRatio="aspect-[9/16]"
    >
      <div className="flex flex-col h-full bg-[#0f0f0f] px-3 py-3 gap-2">
        {/* Annotation 1: Header label */}
        <p className="text-[10px] sm:text-xs font-semibold text-white/90 tracking-wide uppercase">
          Weekly Report
        </p>

        {/* Annotation 2: Section label */}
        <p className="text-[9px] sm:text-[10px] text-white/50">
          Progress Overview
        </p>

        {/* Metrics list */}
        <ul className="flex flex-col gap-2 mt-1" aria-label="Dashboard metrics">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1.5"
            >
              {/* Indicator */}
              <span
                className={cn(
                  "flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold",
                  metric.indicator === "↑" && "bg-emerald-500/20 text-emerald-400",
                  metric.indicator === "↓" && "bg-red-500/20 text-red-400",
                  metric.indicator === "✓" && "bg-violet-500/20 text-violet-400"
                )}
                aria-hidden="true"
              >
                {metric.indicator}
              </span>

              {/* Label */}
              <span className="flex-1 text-[10px] sm:text-xs text-white/80 truncate">
                {metric.label}
              </span>

              {/* Mini progress bar */}
              <div
                className="flex-shrink-0 w-12 h-1.5 rounded-full bg-white/10 overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className={cn(
                    "h-full rounded-full",
                    metric.indicator === "↑" && "bg-emerald-500 w-3/4",
                    metric.indicator === "↓" && "bg-red-500 w-2/5",
                    metric.indicator === "✓" && "bg-violet-500 w-full"
                  )}
                />
              </div>
            </li>
          ))}
        </ul>

        {/* Annotation 3: Footer note */}
        <p className="text-[9px] sm:text-[10px] text-white/40 mt-auto">
          Updated today
        </p>
      </div>
    </DeviceMockup>
  );
}
