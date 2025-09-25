"use client";

interface SkipLinkProps {
  targetId: string;
  label?: string;
  className?: string;
}

export function SkipLink({
  targetId,
  label = "Skip to main content",
  className = "",
}: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={`sr-only focus:not-sr-only fixed top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50 ${className}`}
    >
      {label}
    </a>
  );
}