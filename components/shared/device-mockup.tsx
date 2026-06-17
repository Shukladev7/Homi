import { cn } from "@/lib/utils";

export interface DeviceMockupProps {
  children: React.ReactNode;
  className?: string;
  /** Aspect ratio class, defaults to phone-like 9:16 */
  aspectRatio?: string;
}

/**
 * Reusable device frame component with rounded corners, subtle border,
 * and drop shadow. Renders a dark phone/tablet mockup shell around
 * arbitrary screen content passed as children.
 */
export function DeviceMockup({
  children,
  className,
  aspectRatio = "aspect-[9/16]",
}: DeviceMockupProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border border-white/10",
        "bg-[#0f0f0f] shadow-2xl overflow-hidden",
        aspectRatio,
        className
      )}
      role="img"
      aria-label="Device mockup"
    >
      {/* Notch / status bar area */}
      <div className="absolute top-0 inset-x-0 h-6 bg-black/40 rounded-t-3xl flex items-center justify-center">
        <div className="w-20 h-1.5 rounded-full bg-white/20" />
      </div>

      {/* Screen content */}
      <div className="relative w-full h-full pt-6 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
