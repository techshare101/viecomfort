'use client';

import { useRef, useEffect } from 'react';

interface LiveRegionProps {
  message: string;
  'aria-live': 'polite' | 'assertive';
  'aria-atomic'?: boolean;
  className?: string;
  clearAfter?: number;
}

export default function LiveRegion({
  message,
  'aria-live': ariaLive,
  'aria-atomic': ariaAtomic = true,
  className = '',
  clearAfter = 5000,
}: LiveRegionProps) {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const regionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!message) return;

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Force a re-announce by removing and re-adding the message
    if (regionRef.current) {
      const region = regionRef.current;
      const currentMessage = region.textContent;
      
      if (currentMessage === message) {
        region.textContent = '';
        // Use RAF to ensure the DOM has updated
        requestAnimationFrame(() => {
          region.textContent = message;
        });
      }
    }

    // Clear the message after the specified duration
    if (clearAfter > 0) {
      timeoutRef.current = setTimeout(() => {
        if (regionRef.current) {
          regionRef.current.textContent = '';
        }
      }, clearAfter);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [message, clearAfter]);

  if (!message) return null;

  return (
    <div
      ref={regionRef}
      role="status"
      aria-live={ariaLive}
      aria-atomic={ariaAtomic}
      className={`sr-only ${className}`}
    >
      {message}
    </div>
  );
}