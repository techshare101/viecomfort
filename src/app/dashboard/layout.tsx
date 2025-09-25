"use client";

import { usePathname } from "next/navigation";
import { AccessibilityProvider } from '../../context/AccessibilityContext';
import { AccessibilityControls } from '../../../components/AccessibilityControls';
import { StickyHelpButton } from '../../../components/StickyHelpButton';
import Link from "next/link";
import { Home, ShieldCheck, GraduationCap, Phone, CreditCard, Settings } from "lucide-react";

const navigationItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Learning Bootcamps", href: "/dashboard/bootcamps", icon: GraduationCap },
  { name: "Cyber Guardian", href: "/dashboard/guardian", icon: ShieldCheck },
  { name: "Tech Concierge", href: "/dashboard/concierge", icon: Phone },
  { name: "Account Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AccessibilityProvider>
      {/* Skip to main content link */}
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside 
        className="w-72 bg-white shadow-lg p-6 fixed h-full"
        aria-label="Main navigation"
      >
        <div className="flex items-center space-x-3 mb-10">
          <h1 className="text-2xl font-bold text-blue-700">VieComfort</h1>
        </div>

        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-lg font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Accessibility Controls */}
        <div className="mt-8 px-4">
          <AccessibilityControls />
        </div>

        {/* Help Section */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-blue-50 p-4 rounded-xl">
            <h4 className="text-blue-700 font-medium mb-2">Need Help?</h4>
            <p className="text-blue-600 text-sm mb-3">
              Our team is here to assist you 24/7
            </p>
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-lg">
              Get Support
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        id="main-content"
        className="flex-1 ml-72" 
        role="main"
        tabIndex={-1}
      >
        {children}
        <StickyHelpButton />
      </main>
    </div>
    </AccessibilityProvider>
  );
}