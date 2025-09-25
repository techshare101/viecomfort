"use client";

import { useState, useRef, useEffect } from 'react';
import { ShieldCheck, GraduationCap, Phone, CreditCard, AlertTriangle } from "lucide-react";
import { motion } from 'framer-motion';
import { DashboardCard } from '@/components/DashboardCard';
import { ReportScamModal } from '@/components/ReportScamModal';
import { submitScamReport } from '@/lib/firebase/firebase';
import { transitions } from '@/utils/transitions';
import { useAccessibility } from '@/context/AccessibilityContext';

export default function Dashboard() {
  const [showScamModal, setShowScamModal] = useState(false);
  const { speak } = useAccessibility();
  const mainRef = useRef<HTMLMainElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Handle keyboard navigation in grid
  const handleCardKeyDown = (e: React.KeyboardEvent, href: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.location.href = href;
    }
  };

  // Focus management for modal opening/closing
  useEffect(() => {
    if (showScamModal) {
      // Store current focus
      previousFocusRef.current = document.activeElement as HTMLElement;
    } else if (previousFocusRef.current) {
      // Restore focus when modal closes
      previousFocusRef.current.focus();
    }
  }, [showScamModal]);

  // Handle scam report submission
  const handleScamReport = async (report: string) => {
    try {
      await submitScamReport({
        userId: 'current-user-id', // Replace with actual user ID
        description: report,
        type: 'text',
        status: 'pending',
        notifyFamily: false,
        requestFollowup: false,
      });
      speak('Thank you for reporting this scam. Our team will investigate.');
      return true;
    } catch (error) {
      console.error('Error submitting report:', error);
      return false;
    }
  };

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only fixed top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      <motion.div
        initial="initial"
        animate="animate"
        variants={transitions.variants.fadeIn}
        className="flex-1 p-10"
      >
        <main
          ref={mainRef}
          id="main-content"
          className="focus:outline-none"
          tabIndex={-1}
          role="main"
          aria-label="Dashboard Overview"
        >
          {/* Screen reader announcements */}
          <div
            role="status"
            aria-live="polite"
            className="sr-only"
          >
            {showScamModal ? 'Scam report form opened' : 'Dashboard loaded'}
          </div>

          <h1 className="text-3xl font-semibold mb-6">👋 Welcome back</h1>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            role="list"
            aria-label="Dashboard sections"
          >
            {/* Cyber Guardian */}
            <DashboardCard
              title="Cyber Guardian"
              description="Our AI-powered protection is actively monitoring for threats"
              icon={ShieldCheck}
              iconColor="text-green-600"
              status={{ label: 'Protected', state: 'success' }}
              action={{
                label: 'Report a Scam',
                variant: 'danger',
                icon: AlertTriangle,
                onClick: () => {
                  setShowScamModal(true);
                  speak('Report a scam form opened');
                }
              }}
              onKeyDown={(e) => handleCardKeyDown(e, '/guardian')}
              aria-label="Cyber Guardian - Protection Status: Active"
            />

            {/* Bootcamps */}
            <DashboardCard
              title="Learning Bootcamps"
              description="Your upcoming learning sessions"
              icon={GraduationCap}
              iconColor="text-blue-600"
              status={{ label: '2 Upcoming', state: 'info' }}
              action={{
                label: 'View Schedule',
                onClick: () => window.location.href = '/dashboard/bootcamps'
              }}
              onKeyDown={(e) => handleCardKeyDown(e, '/bootcamps')}
              aria-label="Learning Bootcamps - 2 upcoming sessions"
            />

            {/* Concierge */}
            <DashboardCard
              title="Tech Concierge"
              description="Get personalized tech support anytime"
              icon={Phone}
              iconColor="text-pink-600"
              action={{
                label: 'Request Help',
                onClick: () => window.location.href = '/dashboard/concierge'
              }}
              onKeyDown={(e) => handleCardKeyDown(e, '/concierge')}
              aria-label="Tech Concierge - Request personalized support"
            />

            {/* Subscription */}
            <DashboardCard
              title="Subscription"
              description="Current Plan: Plus (Active)"
              icon={CreditCard}
              iconColor="text-purple-600"
              status={{ label: 'Active', state: 'success' }}
              action={{
                label: 'Manage Plan',
                variant: 'primary',
                onClick: () => window.location.href = '/dashboard/subscription'
              }}
              onKeyDown={(e) => handleCardKeyDown(e, '/subscription')}
              aria-label="Subscription - Plus plan active"
            />
          </div>

          {/* Quick Stats */}
          <section
            className="mt-12"
            aria-labelledby="stats-heading"
            aria-live="polite"
          >
            <h2
              id="stats-heading"
              className="text-2xl font-semibold mb-6"
            >
              📊 Your Activity
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div
                className="bg-white p-4 rounded-xl shadow-md"
                role="status"
              >
                <div className="text-2xl font-bold text-blue-600">3</div>
                <div className="text-gray-600">Bootcamps Completed</div>
              </div>
              <div
                className="bg-white p-4 rounded-xl shadow-md"
                role="status"
              >
                <div className="text-2xl font-bold text-green-600">2</div>
                <div className="text-gray-600">Upcoming Sessions</div>
              </div>
              <div
                className="bg-white p-4 rounded-xl shadow-md"
                role="status"
              >
                <div className="text-2xl font-bold text-red-600">1</div>
                <div className="text-gray-600">Scams Blocked</div>
              </div>
              <div
                className="bg-white p-4 rounded-xl shadow-md"
                role="status"
              >
                <div className="text-2xl font-bold text-purple-600">4</div>
                <div className="text-gray-600">Support Calls</div>
              </div>
            </div>
          </section>
        </main>

        {/* Scam Report Modal */}
        {showScamModal && (
          <ReportScamModal
            onClose={() => setShowScamModal(false)}
            onSubmit={handleScamReport}
          />
        )}
      </motion.div>
    </>
  );
}