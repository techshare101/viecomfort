"use client";

interface LiveRegionProps {
  message: string;
  type?: "polite" | "assertive";
  atomic?: boolean;
  className?: string;
}

export function LiveRegion({
  message,
  type = "polite",
  atomic = true,
  className = "sr-only",
}: LiveRegionProps) {
  return (
    <div
      role="status"
      aria-live={type}
      aria-atomic={atomic}
      className={className}
    >
      {message}
    </div>
  );
}