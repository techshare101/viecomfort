"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  Sun,
  Moon,
  Minus,
  Plus,
} from 'lucide-react';
import { useVoice } from '@/context/VoiceContext';
import { transitions } from '@/utils/transitions';

export function AccessibilityControls() {
  const { speak, setSpeechRate, toggleVoiceFeedback, isVoiceFeedbackEnabled } =
    useVoice();
  const [isOpen, setIsOpen] = useState(false);
  const [textSize, setTextSize] = useState(1);
  const [isHighContrast, setIsHighContrast] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    speak(
      isOpen ? 'Accessibility menu closed' : 'Accessibility menu opened',
      'low'
    );
  };

  const adjustTextSize = (increment: boolean) => {
    const newSize = increment ? textSize + 0.1 : textSize - 0.1;
    if (newSize >= 0.8 && newSize <= 1.4) {
      setTextSize(newSize);
      document.documentElement.style.fontSize = `${newSize * 100}%`;
      speak(
        increment ? 'Text size increased' : 'Text size decreased',
        'low'
      );
    }
  };

  const toggleContrast = () => {
    setIsHighContrast(!isHighContrast);
    document.documentElement.classList.toggle('high-contrast');
    speak(
      isHighContrast
        ? 'High contrast mode disabled'
        : 'High contrast mode enabled',
      'low'
    );
  };

  const adjustSpeechRate = (increment: boolean) => {
    const currentRate = parseFloat(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--speech-rate')
        .replace('s', '')
    );
    const newRate = increment ? currentRate + 0.1 : currentRate - 0.1;
    if (newRate >= 0.5 && newRate <= 1.5) {
      document.documentElement.style.setProperty('--speech-rate', `${newRate}s`);
      setSpeechRate(newRate);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Main Button */}
      <button
        onClick={toggleMenu}
        className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Accessibility controls"
        aria-expanded={isOpen}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      </button>

      {/* Controls Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={transitions.variants.slideIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl p-6 w-72"
          >
            <h2 className="text-xl font-semibold mb-4">Accessibility Options</h2>

            {/* Text Size */}
            <div className="mb-6">
              <label className="text-lg font-medium mb-2 block">Text Size</label>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => adjustTextSize(false)}
                  className="p-2 text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  aria-label="Decrease text size"
                >
                  <ZoomOut className="w-6 h-6" />
                </button>
                <span className="text-lg">{Math.round(textSize * 100)}%</span>
                <button
                  onClick={() => adjustTextSize(true)}
                  className="p-2 text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  aria-label="Increase text size"
                >
                  <ZoomIn className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Voice Feedback */}
            <div className="mb-6">
              <label className="text-lg font-medium mb-2 block">
                Voice Feedback
              </label>
              <button
                onClick={toggleVoiceFeedback}
                className={`w-full flex items-center justify-between p-3 rounded-lg ${
                  isVoiceFeedbackEnabled
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {isVoiceFeedbackEnabled ? (
                  <Volume2 className="w-6 h-6" />
                ) : (
                  <VolumeX className="w-6 h-6" />
                )}
                <span>
                  {isVoiceFeedbackEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </button>
              {isVoiceFeedbackEnabled && (
                <div className="mt-2 flex items-center justify-between">
                  <button
                    onClick={() => adjustSpeechRate(false)}
                    className="p-2 text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    aria-label="Decrease speech rate"
                  >
                    <Minus className="w-6 h-6" />
                  </button>
                  <span className="text-lg">Speech Rate</span>
                  <button
                    onClick={() => adjustSpeechRate(true)}
                    className="p-2 text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    aria-label="Increase speech rate"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
              )}
            </div>

            {/* High Contrast */}
            <div className="mb-6">
              <label className="text-lg font-medium mb-2 block">Contrast</label>
              <button
                onClick={toggleContrast}
                className={`w-full flex items-center justify-between p-3 rounded-lg ${
                  isHighContrast
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {isHighContrast ? (
                  <Moon className="w-6 h-6" />
                ) : (
                  <Sun className="w-6 h-6" />
                )}
                <span>
                  {isHighContrast ? 'High Contrast' : 'Normal Contrast'}
                </span>
              </button>
            </div>

            {/* Help Button */}
            <button
              onClick={() => speak('Opening accessibility help guide', 'high')}
              className="w-full py-3 text-center text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
            >
              Need Help with Accessibility?
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}