"use client";

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Clock, CheckCircle } from "lucide-react";
import {
  SkipLink,
  LiveRegion,
  AccessibleCard,
  AccessibleDialog,
  speak,
  handleKeyboardNavigation,
  generateId,
} from '@/components/accessibility';
import { transitions } from '@/utils/transitions';

const upcomingBootcamps = [
  {
    id: 1,
    title: "Intro to Zoom Meetings",
    date: "Tomorrow, 3:00 PM",
    duration: "45 minutes",
    instructor: "Sarah Johnson",
    level: "Beginner",
    description: "Learn the basics of joining and hosting Zoom meetings with confidence.",
  },
  {
    id: 2,
    title: "Email Safety Essentials",
    date: "Friday, 11:00 AM",
    duration: "60 minutes",
    instructor: "Michael Chen",
    level: "Beginner",
    description: "Protect yourself from email scams and learn safe email practices.",
  },
  {
    id: 3,
    title: "Smartphone Photography",
    date: "Next Tuesday, 2:00 PM",
    duration: "45 minutes",
    instructor: "Emily Rodriguez",
    level: "Beginner",
    description: "Take better photos with your smartphone and share them with family.",
  },
];

const completedBootcamps = [
  {
    id: 4,
    title: "Password Security 101",
    completedDate: "Last Week",
    instructor: "David Wilson",
  },
  {
    id: 5,
    title: "Social Media Basics",
    completedDate: "2 Weeks ago",
    instructor: "Lisa Thompson",
  },
];

export default function Bootcamps() {
  const [showEnrollDialog, setShowEnrollDialog] = useState(false);
  const [selectedBootcamp, setSelectedBootcamp] = useState<typeof upcomingBootcamps[0] | null>(null);
  const [status, setStatus] = useState('');
  const mainRef = useRef<HTMLElement>(null);

  const handleEnroll = (bootcamp: typeof upcomingBootcamps[0]) => {
    setSelectedBootcamp(bootcamp);
    setShowEnrollDialog(true);
    speak(`Opening enrollment for ${bootcamp.title}`);
  };

  const confirmEnrollment = () => {
    if (selectedBootcamp) {
      setShowEnrollDialog(false);
      setStatus(`Successfully enrolled in ${selectedBootcamp.title}`);
      speak(`Successfully enrolled in ${selectedBootcamp.title}. Your session is scheduled for ${selectedBootcamp.date}`);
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
          aria-label="Digital Literacy Bootcamps"
        >
          <h1 className="text-3xl font-semibold mb-6">
            🎓 Digital Literacy Bootcamps
          </h1>

          {/* Upcoming Sessions */}
          <section
            aria-labelledby="upcoming-heading"
            className="mb-12"
          >
            <h2
              id="upcoming-heading"
              className="text-2xl font-semibold mb-6"
            >
              📅 Upcoming Sessions
            </h2>
            <div className="grid gap-6">
              {upcomingBootcamps.map((bootcamp) => (
                <AccessibleCard
                  key={bootcamp.id}
                  id={generateId(`bootcamp-${bootcamp.id}`)}
                  title={bootcamp.title}
                  description={bootcamp.description}
                  icon={GraduationCap}
                  iconColor="text-blue-600"
                  status={{ label: bootcamp.level, state: 'info' }}
                  action={{
                    label: 'Join Session',
                    onClick: () => handleEnroll(bootcamp),
                    variant: 'primary'
                  }}
                >
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span>{bootcamp.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-5 h-5 mr-2" />
                      <span>{bootcamp.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      <span>Instructor: {bootcamp.instructor}</span>
                    </div>
                  </div>
                </AccessibleCard>
              ))}
            </div>
          </section>

          {/* Completed Sessions */}
          <section
            aria-labelledby="completed-heading"
          >
            <h2
              id="completed-heading"
              className="text-2xl font-semibold mb-6"
            >
              ✅ Completed Sessions
            </h2>
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="divide-y divide-gray-100">
                {completedBootcamps.map((bootcamp) => (
                  <div
                    key={bootcamp.id}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <h3 className="text-lg font-medium">
                            {bootcamp.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 mt-1">
                          Completed {bootcamp.completedDate} • {bootcamp.instructor}
                        </p>
                      </div>
                      <button
                        className="text-blue-600 hover:text-blue-700 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-3 py-1"
                        onClick={() => {
                          speak(`Opening materials for ${bootcamp.title}`);
                        }}
                      >
                        Review Materials
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Enrollment Dialog */}
          {showEnrollDialog && selectedBootcamp && (
            <AccessibleDialog
              id={generateId('enroll-dialog')}
              title={`Enroll in ${selectedBootcamp.title}`}
              isOpen={showEnrollDialog}
              onClose={() => {
                setShowEnrollDialog(false);
                speak('Enrollment cancelled');
              }}
            >
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Would you like to enroll in this bootcamp session?
                </p>
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-gray-500" />
                    <span>{selectedBootcamp.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-gray-500" />
                    <span>{selectedBootcamp.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-gray-500" />
                    <span>Instructor: {selectedBootcamp.instructor}</span>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => {
                      setShowEnrollDialog(false);
                      speak('Enrollment cancelled');
                    }}
                    className="px-4 py-2 text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmEnrollment}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Confirm Enrollment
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