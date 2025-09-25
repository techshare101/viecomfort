"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, Clock, Settings, Check, X, AlertTriangle, Video } from 'lucide-react';
import { transitions } from '@/utils/transitions';

interface RequestCallModalProps {
  onClose: () => void;
  onSubmit: (request: CallRequest) => Promise<void>;
}

interface CallRequest {
  type: 'video' | 'phone';
  date: string;
  time: string;
  preferences: {
    reminder: boolean;
    extraTime: boolean;
    preferredSpecialist?: string;
  };
}

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '2:00 PM', '3:00 PM', '4:00 PM'
];

export function RequestCallModal({ onClose, onSubmit }: RequestCallModalProps) {
  const [step, setStep] = useState<'type' | 'schedule' | 'preferences' | 'confirm' | 'success'>('type');
  const [request, setRequest] = useState<CallRequest>({
    type: 'phone',
    date: '',
    time: '',
    preferences: {
      reminder: true,
      extraTime: false,
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get next 7 available days
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  });

  const handleSubmit = async () => {
    if (!request.date || !request.time) {
      setError('Please select both a date and time for your call.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(request);
      setStep('success');
    } catch (err) {
      setError('We could not schedule your call. Please try again or contact support.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        variants={transitions.variants.slideIn}
        initial="initial"
        animate="animate"
        exit="exit"
        className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            {['Call Type', 'Schedule', 'Preferences', 'Confirm'].map((label, index) => (
              <div
                key={label}
                className={`text-sm ${
                  ['type', 'schedule', 'preferences', 'confirm'].indexOf(step) >= index
                    ? 'text-blue-600'
                    : 'text-gray-400'
                }`}
              >
                {label}
              </div>
            ))}
          </div>
          <div className="h-2 bg-gray-100 rounded-full">
            <div
              className="h-2 bg-blue-600 rounded-full transition-all duration-300"
              style={{
                width: `${
                  step === 'type'
                    ? '25%'
                    : step === 'schedule'
                    ? '50%'
                    : step === 'preferences'
                    ? '75%'
                    : '100%'
                }`,
              }}
            />
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 'type' && (
            <motion.div
              key="type"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-900">How would you like to talk?</h2>
              <div className="grid gap-4">
                <button
                  onClick={() => {
                    setRequest(prev => ({ ...prev, type: 'phone' }));
                    setStep('schedule');
                  }}
                  className="bg-blue-50 p-6 rounded-xl hover:bg-blue-100 transition-colors text-left"
                >
                  <div className="flex items-center space-x-4">
                    <Phone className="w-8 h-8 text-blue-600" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">Phone Call</h3>
                      <p className="text-gray-600">Talk with us over the phone</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setRequest(prev => ({ ...prev, type: 'video' }));
                    setStep('schedule');
                  }}
                  className="bg-blue-50 p-6 rounded-xl hover:bg-blue-100 transition-colors text-left"
                >
                  <div className="flex items-center space-x-4">
                    <Video className="w-8 h-8 text-blue-600" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">Video Call</h3>
                      <p className="text-gray-600">See and talk with us face-to-face</p>
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === 'schedule' && (
            <motion.div
              key="schedule"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-900">When would you like to talk?</h2>
              
              {/* Date Selection */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-3">Select a Date</h3>
                <div className="grid gap-3">
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setRequest(prev => ({ ...prev, date }))}
                      className={`p-4 rounded-xl text-left transition-colors ${
                        request.date === date
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-3">Select a Time</h3>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setRequest(prev => ({ ...prev, time }))}
                      className={`p-4 rounded-xl transition-colors ${
                        request.time === time
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep('type')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('preferences')}
                  disabled={!request.date || !request.time}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 'preferences' && (
            <motion.div
              key="preferences"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-900">Additional Preferences</h2>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-6 h-6 text-gray-600" />
                    <span className="text-lg">Need Extra Time?</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={request.preferences.extraTime}
                    onChange={(e) => setRequest(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, extraTime: e.target.checked }
                    }))}
                    className="w-6 h-6 rounded-lg"
                  />
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-6 h-6 text-gray-600" />
                    <span className="text-lg">Send Me Reminders</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={request.preferences.reminder}
                    onChange={(e) => setRequest(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, reminder: e.target.checked }
                    }))}
                    className="w-6 h-6 rounded-lg"
                  />
                </label>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep('schedule')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('confirm')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 'confirm' && (
            <motion.div
              key="confirm"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-900">Confirm Your Call</h2>
              
              <div className="bg-gray-50 p-6 rounded-xl space-y-4">
                <div className="flex items-center space-x-3">
                  {request.type === 'video' ? (
                    <Video className="w-6 h-6 text-blue-600" />
                  ) : (
                    <Phone className="w-6 h-6 text-blue-600" />
                  )}
                  <span className="text-lg">
                    {request.type === 'video' ? 'Video Call' : 'Phone Call'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <span className="text-lg">{request.date}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <span className="text-lg">{request.time}</span>
                </div>

                {request.preferences.extraTime && (
                  <div className="flex items-center space-x-3">
                    <Settings className="w-6 h-6 text-blue-600" />
                    <span className="text-lg">Extended Time Requested</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep('preferences')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Scheduling...' : 'Schedule Call'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              {...transitions.variants.fadeIn}
              className="text-center space-y-4"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Your call is scheduled!
              </h3>
              <p className="text-lg text-gray-600">
                We'll {request.preferences.reminder ? 'send you a reminder and ' : ''} 
                see you on {request.date} at {request.time}
              </p>
              <button
                onClick={onClose}
                className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-colors text-lg"
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-4 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg"
            >
              <div className="flex items-start">
                <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mr-3" />
                <div>
                  <p className="text-red-700">{error}</p>
                  <div className="mt-3">
                    <a
                      href="tel:1-800-VIE-HELP"
                      className="flex items-center text-red-600 hover:underline"
                    >
                      Need help? Call Support
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}