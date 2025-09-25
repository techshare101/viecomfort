"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { useVoice } from '@/context/VoiceContext';
import { transitions } from '@/utils/transitions';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: {
    name: string;
    href: string;
    icon: any;
    description: string;
  }[];
}

export function MobileMenu({ isOpen, onClose, items }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { speak } = useVoice();
  const firstItemRef = useRef<HTMLAnchorElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Trap focus within menu
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key !== 'Tab') return;

      const focusableElements = menuRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      ) as NodeListOf<HTMLElement>;

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    firstItemRef.current?.focus();

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Menu */}
          <motion.div
            ref={menuRef}
            variants={transitions.variants.slideIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-y-0 left-0 w-80 bg-white shadow-xl z-50 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* Close button */}
            <button
              ref={closeButtonRef}
              onClick={() => {
                onClose();
                speak('Menu closed', 'low');
              }}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Menu items */}
            <nav className="mt-16 px-4" role="navigation">
              <ul role="menu" className="space-y-2">
                {items.map((item, index) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.name} role="none">
                      <Link
                        href={item.href}
                        ref={index === 0 ? firstItemRef : undefined}
                        className={`flex items-center px-4 py-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          speak(`Navigating to ${item.name}`, 'high');
                          onClose();
                        }}
                        onFocus={() => speak(item.description, 'low')}
                      >
                        <Icon className="w-6 h-6 mr-3" aria-hidden="true" />
                        <span className="text-lg font-medium flex-1">
                          {item.name}
                        </span>
                        <ChevronRight
                          className="w-5 h-5 text-gray-400"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Help section */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50">
              <button
                onClick={() => {
                  speak('Opening help menu', 'high');
                  // Implementation for help menu
                }}
                className="w-full py-3 px-4 text-lg text-center text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
              >
                Need Help?
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}