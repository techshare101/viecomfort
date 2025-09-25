"use client";

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  AlertTriangle,
  Bell,
  Shield,
  CheckCircle,
  XCircle,
  LockIcon,
  Smartphone,
  Settings,
} from "lucide-react";
import {
  SkipLink,
  LiveRegion,
  AccessibleCard,
  AccessibleDialog,
  speak,
  handleKeyboardNavigation,
  generateId,
  announceStatus,
} from '@/components/accessibility';
import { transitions } from '@/utils/transitions';
import { submitScamReport } from '@/lib/firebase/firebase';

const securityAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Suspicious Email Detected",
    description: "An email claiming to be from your bank was blocked",
    date: "Today, 10:30 AM",
    action: "View Details",
  },
  {
    id: 2,
    type: "success",
    title: "Password Change Successful",
    description: "Your Facebook password was updated securely",
    date: "Yesterday, 3:15 PM",
    action: "Dismiss",
  },
];

const securityChecks = [
  {
    id: 1,
    title: "Password Security",
    status: "success",
    message: "All your passwords are strong and unique",
    icon: LockIcon,
  },
  {
    id: 2,
    title: "Two-Factor Authentication",
    status: "warning",
    message: "Enable 2FA on your email account for extra security",
    icon: Shield,
  },
  {
    id: 3,
    title: "Device Security",
    status: "success",
    message: "Your device's security is up to date",
    icon: Smartphone,
  },
  {
    id: 4,
    title: "Privacy Settings",
    status: "success",
    message: "Your privacy settings are properly configured",
    icon: Settings,
  },
];

export default function Guardian() {
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<typeof securityAlerts[0] | null>(null);
  const [status, setStatus] = useState('');
  const mainRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // Keyboard navigation between cards
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      
      const focusableCards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const currentIndex = focusableCards.findIndex(card => card === document.activeElement);
      
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : focusableCards.length - 1;
          focusableCards[prevIndex]?.focus();
          break;
        case 'ArrowDown':
          e.preventDefault();
          const nextIndex = currentIndex < focusableCards.length - 1 ? currentIndex + 1 : 0;
          focusableCards[nextIndex]?.focus();
          break;
        case 'Home':
          e.preventDefault();
          focusableCards[0]?.focus();
          break;
        case 'End':
          e.preventDefault();
          focusableCards[focusableCards.length - 1]?.focus();
          break;
      }
    };

    mainRef.current?.addEventListener('keydown', handleKeyDown);
    return () => mainRef.current?.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScamReport = async (report: string) => {
    try {
      await submitScamReport({
        userId: 'current-user-id',
        description: report,
        type: 'text',
        status: 'pending',
        notifyFamily: false,
        requestFollowup: false,
      });
      setStatus('Your scam report has been submitted successfully.');
      speak('Thank you for reporting this scam. Our team will investigate and contact you if needed.');
      return true;
    } catch (error) {
      setStatus('There was an error submitting your report. Please try again or contact support.');
      speak('Sorry, we could not submit your report. Please try again or contact our support team for help.');
      return false;
    }
  };

  const handleAlertAction = (alert: typeof securityAlerts[0]) => {
    setSelectedAlert(alert);
    if (alert.type === 'warning') {
      setShowDetailsDialog(true);
      speak(`Opening details for ${alert.title}`);
    } else {
      announceStatus(`${alert.title} has been dismissed`);
      speak('Alert dismissed');
    }
  };

  return (
    <>
      <SkipLink targetId="main-content" />
      <LiveRegion message={status} />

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
          aria-label="Cyber Guardian Dashboard"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-semibold mb-2">
              🛡️ Cyber Guardian
            </h1>
            <p className="text-xl text-gray-600">
              Your personal security dashboard and protection status
            </p>
          </div>

          {/* Protection Status */}
          <section
            aria-labelledby="protection-status"
            className="mb-12"
          >
            <AccessibleCard
              id="protection-status"
              title="Protection Status"
              icon={Shield}
              iconColor="text-green-600"
              status={{ label: 'Active & Protected', state: 'success' }}
              action={{
                label: 'Report a Scam',
                variant: 'danger',
                onClick: () => {
                  setShowReportDialog(true);
                  speak('Opening scam report form');
                }
              }}
            >
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                {securityChecks.map((check, index) => {
                  const Icon = check.icon;
                  return (
                    <div
                      key={check.id}
                      ref={el => cardRefs.current[index] = el}
                      tabIndex={0}
                      role="region"
                      aria-label={`${check.title}: ${check.message}`}
                      className="flex items-start space-x-3 p-4 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <Icon className={`w-6 h-6 ${
                        check.status === 'success' ? 'text-green-500' : 'text-yellow-500'
                      } flex-shrink-0`} />
                      <div>
                        <h3 className="text-lg font-medium mb-1">{check.title}</h3>
                        <p className="text-gray-600">{check.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AccessibleCard>
          </section>

          {/* Recent Alerts */}
          <section
            aria-labelledby="alerts-heading"
            className="mb-12"
          >
            <h2
              id="alerts-heading"
              className="text-2xl font-semibold mb-6"
            >
              🔔 Recent Alerts
            </h2>
            <div className="space-y-4">
              {securityAlerts.map((alert, index) => (
                <AccessibleCard
                  key={alert.id}
                  id={generateId(`alert-${alert.id}`)}
                  title={alert.title}
                  description={alert.description}
                  icon={alert.type === 'warning' ? AlertTriangle : CheckCircle}
                  iconColor={alert.type === 'warning' ? 'text-yellow-500' : 'text-green-500'}
                  status={{
                    label: alert.type === 'warning' ? 'Warning' : 'Success',
                    state: alert.type === 'warning' ? 'warning' : 'success'
                  }}
                  action={{
                    label: alert.action,
                    variant: alert.type === 'warning' ? 'danger' : 'primary',
                    onClick: () => handleAlertAction(alert)
                  }}
                >
                  <p className="text-gray-500 text-sm mt-2">{alert.date}</p>
                </AccessibleCard>
              ))}
            </div>
          </section>

          {/* Report Scam Dialog */}
          {showReportDialog && (
            <AccessibleDialog
              id="report-scam-dialog"
              title="Report a Scam"
              isOpen={showReportDialog}
              onClose={() => {
                setShowReportDialog(false);
                speak('Scam report form closed');
              }}
            >
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Please describe the suspicious activity you've encountered. Your report helps protect others.
                </p>
                <textarea
                  className="w-full h-32 p-3 text-lg border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe what happened..."
                  aria-label="Scam description"
                />
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowReportDialog(false);
                      speak('Report cancelled');
                    }}
                    className="px-4 py-2 text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleScamReport('Sample report text')}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    Submit Report
                  </button>
                </div>
              </div>
            </AccessibleDialog>
          )}

          {/* Alert Details Dialog */}
          {showDetailsDialog && selectedAlert && (
            <AccessibleDialog
              id="alert-details-dialog"
              title={selectedAlert.title}
              isOpen={showDetailsDialog}
              onClose={() => {
                setShowDetailsDialog(false);
                speak('Alert details closed');
              }}
            >
              <div className="space-y-4">
                <p className="text-lg text-gray-700">{selectedAlert.description}</p>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-yellow-800 mb-2">
                    How to Stay Safe
                  </h3>
                  <ul className="list-disc list-inside text-yellow-700 space-y-2">
                    <li>Never share personal information via email</li>
                    <li>Contact your bank directly using official numbers</li>
                    <li>Report suspicious activities immediately</li>
                  </ul>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setShowDetailsDialog(false);
                      speak('Alert details closed');
                    }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Got It
                  </button>
                </div>
              </div>
            </AccessibleDialog>
          )}
        </main>
      </motion.div>
    </>
  );
}