"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { transitions } from "@/utils/transitions";
import FocusTrap from 'focus-trap-react';

interface AccessibleDialogProps {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

export function AccessibleDialog({
  id,
  title,
  isOpen,
  onClose,
  children,
  className = "",
}: AccessibleDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element
      previousFocusRef.current = document.activeElement as HTMLElement;

      // Handle Escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      document.addEventListener("keydown", handleEscape);

      return () => {
        document.removeEventListener("keydown", handleEscape);
        // Restore focus when dialog closes
        if (previousFocusRef.current) {
          previousFocusRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
<FocusTrap
      active={isOpen}
      focusTrapOptions={{ onDeactivate: onClose }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      >
        <motion.div
          ref={dialogRef}
          variants={transitions.variants.slideIn}
          initial="initial"
          animate="animate"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-labelledby={id}
          className={`bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl relative ${className}`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <X className="w-6 h-6" aria-hidden="true" />
            <span className="sr-only">Close dialog</span>
          </button>

          {/* Title */}
          <h2 id={id} className="text-2xl font-bold text-gray-900 mb-4">
            {title}
          </h2>

          {/* Content */}
          {children}
        </motion.div>
      </motion.div>
    </FocusTrap>
  );
}