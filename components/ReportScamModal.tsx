"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, AlertTriangle, Phone, Check, Loader2 } from 'lucide-react';
import { transitions } from '@/utils/transitions';

interface ReportScamModalProps {
  onClose: () => void;
  onSubmit: (report: string) => Promise<void>;
}

export function ReportScamModal({ onClose, onSubmit }: ReportScamModalProps) {
  const [step, setStep] = useState<'choose' | 'voice' | 'type' | 'success'>('choose');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const newTranscript = event.results[current][0].transcript;
          setTranscript(prev => prev + ' ' + newTranscript);
        };

        recognition.onerror = () => {
          setError("We couldn't hear you. Please try again or type instead.");
          setIsRecording(false);
        };

        recognition.onend = () => setIsRecording(false);

        setRecognition(recognition);
      }
    }
  }, []);

  // Focus trap and keyboard navigation
  useEffect(() => {
    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements?.length) {
      (focusableElements[0] as HTMLElement).focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current || !focusableElements?.length) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const startRecording = () => {
    if (!recognition) {
      setError("Voice input isn't supported on your device. Please type your report instead.");
      setStep('type');
      return;
    }

    setError(null);
    setTranscript("");
    setIsRecording(true);
    recognition.start();
    setStep('voice');
  };

  const stopRecording = () => {
    if (recognition && isRecording) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async () => {
    if (!transcript.trim()) {
      setError("Please provide some details about the scam before submitting.");
      return;
    }

    setLoading(true);
    try {
      await onSubmit(transcript);
      setStep('success');
    } catch (error) {
      setError("We couldn't submit your report. Please try again or contact support.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      ref={modalRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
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
          <h2 id="modal-title" className="text-2xl font-bold text-gray-900">Report Suspicious Activity</h2>
          <p className="text-lg text-gray-600 mt-2">
            Help protect others by reporting suspicious activity
          </p>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 'choose' && (
            <motion.div
              key="choose"
              {...transitions.variants.fadeIn}
              className="space-y-4"
            >
              <button
                onClick={startRecording}
                className="w-full bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center space-x-3 text-xl"
              >
                <Mic className="w-6 h-6" />
                <span>🎤 Speak My Report</span>
              </button>
              <button
                onClick={() => setStep('type')}
                className="w-full bg-gray-100 text-gray-700 p-6 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center space-x-3 text-xl"
              >
                <span>⌨️ Type My Report</span>
              </button>
            </motion.div>
          )}

          {step === 'voice' && (
            <motion.div
              key="voice"
              {...transitions.variants.fadeIn}
              className="space-y-4"
            >
              <div className="bg-blue-50 p-6 rounded-xl text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${isRecording ? 'bg-red-100' : 'bg-blue-100'} mb-4`}>
                  <Mic className={`w-8 h-8 ${isRecording ? 'text-red-600' : 'text-blue-600'} ${isRecording ? 'animate-pulse' : ''}`} />
                </div>
                <p className="text-lg font-medium text-gray-900">
                  {isRecording ? "We're listening..." : "Ready to record"}
                </p>
                <p className="text-gray-600 mt-2">
                  {isRecording ? "Speak clearly into your microphone" : "Click the button to start"}
                </p>
              </div>

              {transcript && (
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-lg">{transcript}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`flex-1 p-4 rounded-xl text-white text-lg transition-colors ${
                    isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isRecording ? 'Stop Recording' : 'Start Recording'}
                </button>
                {transcript && (
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-colors text-lg disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Submit Report'}
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {step === 'type' && (
            <motion.div
              key="type"
              {...transitions.variants.fadeIn}
              className="space-y-4"
            >
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Please describe the suspicious activity in detail..."
                className="w-full h-40 p-4 text-lg border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-colors text-lg flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                <span>{loading ? 'Submitting...' : 'Submit Report'}</span>
              </button>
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
                Thank you for your report
              </h3>
              <p className="text-lg text-gray-600">
                We'll review this and contact you if we need more information
              </p>
              <button
                onClick={onClose}
                className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-colors text-lg"
              >
                Return to Dashboard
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
                  <div className="mt-3 flex gap-3">
                    {step === 'voice' && (
                      <>
                        <button
                          onClick={startRecording}
                          className="text-blue-600 hover:underline"
                        >
                          Try Again
                        </button>
                        <button
                          onClick={() => setStep('type')}
                          className="text-blue-600 hover:underline"
                        >
                          Type Instead
                        </button>
                      </>
                    )}
                    <a
                      href="tel:1-800-VIE-HELP"
                      className="flex items-center text-red-600 hover:underline"
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Call Support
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