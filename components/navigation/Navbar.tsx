"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  GraduationCap,
  Shield,
  Phone,
  User,
  Menu,
  X,
} from 'lucide-react';
import { speak } from '@/utils/accessibility';

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    description: 'Return to your dashboard overview',
  },
  {
    name: 'Bootcamps',
    href: '/bootcamps',
    icon: GraduationCap,
    description: 'Access digital literacy training sessions',
  },
  {
    name: 'Cyber Guardian',
    href: '/guardian',
    icon: Shield,
    description: 'View your security status and alerts',
  },
  {
    name: 'Tech Concierge',
    href: '/concierge',
    icon: Phone,
    description: 'Get personalized tech support',
  },
  {
    name: 'Account',
    href: '/account',
    icon: User,
    description: 'Manage your account settings',
  },
];

export function Navbar() {
  // Initialize voice feedback with welcome message
  useEffect(() => {
    speak('Navigation menu available. Use arrow keys to move between items.');
  }, []);
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;

      e.preventDefault();
      const items = navigationItems.length;

      switch (e.key) {
        case 'ArrowUp':
          setFocusedIndex(prev => (prev <= 0 ? items - 1 : prev - 1));
          break;
        case 'ArrowDown':
          setFocusedIndex(prev => (prev >= items - 1 ? 0 : prev + 1));
          break;
        case 'Home':
          setFocusedIndex(0);
          break;
        case 'End':
          setFocusedIndex(items - 1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus management
  useEffect(() => {
    if (focusedIndex >= 0) {
      const navItems = document.querySelectorAll('[role="menuitem"]');
      (navItems[focusedIndex] as HTMLElement)?.focus();
    }
  }, [focusedIndex]);

  // Announce current page on mount
  useEffect(() => {
    const currentItem = navigationItems.find(item => item.href === pathname);
    if (currentItem) {
      speak(`Current page: ${currentItem.name}`);
    }
  }, [pathname]);

  // Handle Escape key in mobile menu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        speak('Navigation menu closed');
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    speak(isMobileMenuOpen ? 'Navigation menu closed' : 'Navigation menu opened');
  };

  return (
    <nav
      className="bg-white shadow-lg"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Mobile menu button */}
      <div className="md:hidden p-4">
        <button
          onClick={toggleMobileMenu}
          className="text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-lg"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="menu"
        aria-expanded={isMobileMenuOpen}
        aria-label="Mobile navigation"
        className={`${
          isMobileMenuOpen ? 'block' : 'hidden'
        } md:hidden`}
      >
        {navigationItems.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`block p-4 text-lg ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
              } focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500`}
              role="menuitem"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                speak(`Navigating to ${item.name}. ${item.description}`);
                setIsMobileMenuOpen(false);
              }}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="h-6 w-6" />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Desktop menu */}
      <div className="hidden md:flex justify-center items-center h-16 px-4">
        <div
          className="flex space-x-4"
          role="menubar"
          aria-label="Main navigation"
        >
          {navigationItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                role="menuitem"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => speak(`Navigating to ${item.name}. ${item.description}`)}
                onMouseEnter={() => speak(item.description)}
                onFocus={() => {
                  speak(item.description);
                  setFocusedIndex(index);
                }}
                title={item.description}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-lg">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}