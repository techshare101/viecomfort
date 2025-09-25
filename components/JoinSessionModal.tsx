"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Mic, Volume2, Calendar, X, Check, AlertTriangle } from 'lucide-react';
import { transitions } from '@/utils/transitions';
import FocusTrap from 'focus-trap-react';

interface JoinSessionModalProps {
  session: {
    title: string;
    date: string;
    instructor: string;
  };
  onClose: () => void;
  onJoin: () => Promise<void>;
}

export function JoinSessionModal({ session, onClose, onJoin }: JoinSessionModalProps) {
  const [step, setStep] = useState<'check' | 'preview' | 'join' | 'success'>('check');
  const [deviceStatus, setDeviceStatus] = useState({
    camera: false,
    microphone: false,
    speaker: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reminderSet, setReminderSet] = useState(false);

  const checkDevices = async () => {
    setLoading(true);
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      stream.getTracks().forEach(track => track.stop());
      
      setDeviceStatus({
        camera: true,
        microphone: true,
        speaker: true,
      });
      setStep('preview');
    } catch (err) {
      setError("We couldn't access your camera or microphone. Please check your device settings.");
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    setLoading(true);
    try {
      await onJoin();
      setStep('success');
    } catch (err) {
      setError("We couldn't connect you to the session. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const setReminder = () => {
    // In production, this would integrate with calendar APIs
    const event = {
      title: session.title,
      date: session.date,
      details: `Bootcamp session with ${session.instructor}`,
    };
    console.log('Setting calendar reminder:', event);
    setReminderSet(true);
  };

  return (
<FocusTrap
      active={true}
      focusTrapOptions={{ onDeactivate: onClose }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-title"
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
          <X className="w-6 h-6" aria-hidden="true" />
          <span className="sr-only">Close modal</span>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 id="session-title" className="text-2xl font-bold text-gray-900">{session.title}</h2>
          <p className="text-lg text-gray-600 mt-2">
            {session.date} with {session.instructor}
          </p>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 'check' && (
            <motion.div
              key="check"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-lg text-blue-700">
                  Let's check your device setup before joining
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Video className="w-6 h-6 text-gray-600" />
                    <span className="text-lg">Camera</span>
                  </div>
                  {deviceStatus.camera && <Check className="w-6 h-6 text-green-500" />}
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mic className="w-6 h-6 text-gray-600" />
                    <span className="text-lg">Microphone</span>
                  </div>
                  {deviceStatus.microphone && <Check className="w-6 h-6 text-green-500" />}
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Volume2 className="w-6 h-6 text-gray-600" />
                    <span className="text-lg">Speaker</span>
                  </div>
                  {deviceStatus.speaker && <Check className="w-6 h-6 text-green-500" />}
                </div>
              </div>

              <button
                onClick={checkDevices}
                disabled={loading}
                className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-colors text-lg flex items-center justify-center space-x-2"
              >
                {loading ? "Checking Devices..." : "Check My Devices"}
              </button>

              {!reminderSet && (
                <button
                  onClick={setReminder}
                  className="w-full bg-gray-100 text-gray-700 p-4 rounded-xl hover:bg-gray-200 transition-colors text-lg flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-6 h-6" />
                  <span>Set a Reminder</span>
                </button>
              )}
            </motion.div>
          )}

          {step === 'preview' && (
            <motion.div
              key="preview"
              {...transitions.variants.fadeIn}
              className="space-y-6"
            >
              <div className="bg-gray-900 rounded-xl aspect-video flex items-center justify-center">
                <Video className="w-16 h-16 text-white opacity-50" />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleJoin}
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-colors text-lg"
                >
                  {loading ? "Joining..." : "Join Session"}
                </button>
                <button
                  onClick={() => setStep('check')}
                  className="bg-gray-100 text-gray-700 p-4 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  <X className="w-6 h-6" />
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
                You're all set!
              </h3>
              <p className="text-lg text-gray-600">
                Your session will begin in a new window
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
    </FocusTrap>
  );
}