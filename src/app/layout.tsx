import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { VoiceProvider } from '@/context/VoiceContext';
import { AuthProvider } from '@/context/AuthContext';
import { AccessibilityControls } from '@/components/accessibility/AccessibilityControls';
import { Navbar } from '@/components/navigation/Navbar';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VieComfort - Senior-Friendly Tech Support',
  description: 'Friendly, patient tech support for seniors - independence with peace of mind.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
<VoiceProvider>
          <AuthProvider>
        {/* Skip link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only fixed top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50"
        >
          Skip to main content
        </a>

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <main id="main-content" className="min-h-screen bg-gray-50">
          {children}
        </main>

        {/* Status announcer for screen readers */}
        <div
          role="status"
          aria-live="polite"
          className="sr-only"
        ></div>
        
        {/* Accessibility Controls */}
        <AccessibilityControls />
</AuthProvider>
        </VoiceProvider>
      </body>
    </html>
  );
}