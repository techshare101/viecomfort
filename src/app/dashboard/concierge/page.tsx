"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, MessageSquare, Clock, CheckCircle, Video } from "lucide-react";
import { RequestCallModal } from '@/components/RequestCallModal';
import { transitions } from '@/utils/transitions';

const upcomingAppointments = [
  {
    id: 1,
    type: "video",
    title: "Smart TV Setup Help",
    date: "Tomorrow, 2:00 PM",
    duration: "30 minutes",
    specialist: "Robert Brown",
    status: "confirmed",
  },
];

const pastSessions = [
  {
    id: 2,
    type: "call",
    title: "iPhone Settings Configuration",
    date: "Last Tuesday",
    specialist: "Emma Davis",
    rating: 5,
  },
  {
    id: 3,
    type: "video",
    title: "Printer Installation Help",
    date: "2 weeks ago",
    specialist: "James Wilson",
    rating: 5,
  },
];

const commonIssues = [
  {
    id: 1,
    title: "Device Setup",
    description: "Help with new smartphones, tablets, or computers",
    icon: Phone,
  },
  {
    id: 2,
    title: "Software Updates",
    description: "Assistance with updating your devices safely",
    icon: CheckCircle,
  },
  {
    id: 3,
    title: "Internet Issues",
    description: "Help with WiFi or internet connection problems",
    icon: MessageSquare,
  },
];

export default function Concierge() {
  const [showRequestModal, setShowRequestModal] = useState(false);
  
  const handleCallRequest = async (request: any) => {
    // In production, this would connect to your scheduling system
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Call scheduled:', request);
  };
  const [loading, setLoading] = useState('');

  const handleAction = async (action: string) => {
    setLoading(action);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading('');
  };
  return (
    <main className="flex-1 p-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Phone className="w-8 h-8 text-pink-600" />
          <h1 className="text-3xl font-semibold">Tech Concierge</h1>
        </div>
        <p className="text-xl text-gray-600">
          Your personal tech support team, available 24/7
        </p>
      </div>

      {/* Quick Actions */}
      <section className="mb-12">
        <div className="grid md:grid-cols-2 gap-6">
          <button className="bg-pink-600 text-white p-8 rounded-2xl hover:bg-pink-700 transition-colors flex items-center justify-center space-x-4 text-xl">
            <Phone className="w-6 h-6" />
            <span onClick={() => setShowRequestModal(true)}>Request Immediate Help</span>
          </button>
          <button className="bg-blue-600 text-white p-8 rounded-2xl hover:bg-blue-700 transition-colors flex items-center justify-center space-x-4 text-xl">
            <Calendar className="w-6 h-6" />
            <span>Schedule an Appointment</span>
          </button>
        </div>
      </section>

      {/* Upcoming Appointments */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">📅 Upcoming Appointments</h2>
        <div className="space-y-4">
          {upcomingAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <Video className="w-6 h-6 text-blue-600" />
                    <h3 className="text-xl font-semibold">{appointment.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      {appointment.duration}
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 mr-2" />
                      {appointment.specialist}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg">
                    Join Session
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors text-lg">
                    Reschedule
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Tech Issues */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">🔧 Common Tech Issues</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {commonIssues.map((issue) => {
            const Icon = issue.icon;
            return (
              <button
                key={issue.id}
className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow text-left focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                <Icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{issue.title}</h3>
                <p className="text-gray-600">{issue.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Past Sessions */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">✅ Past Sessions</h2>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="divide-y divide-gray-100">
            {pastSessions.map((session) => (
              <div key={session.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      {session.type === "video" ? (
                        <Video className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Phone className="w-5 h-5 text-pink-600" />
                      )}
                      <h3 className="text-lg font-medium">{session.title}</h3>
                    </div>
                    <p className="text-gray-600 mt-1">
                      {session.date} • {session.specialist}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {"⭐".repeat(session.rating)}
                    <button className="text-blue-600 hover:text-blue-700 text-lg ml-4">
                      View Summary
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Call Modal */}
      {showRequestModal && (
        <RequestCallModal
          onClose={() => setShowRequestModal(false)}
          onSubmit={handleCallRequest}
        />
      )}
    </main>
  );
}