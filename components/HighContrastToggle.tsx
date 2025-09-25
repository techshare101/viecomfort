'use client';

import { useState, useEffect } from 'react';
import { useVoice } from '@/context/VoiceContext';

export default function HighContrastToggle() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const { speak } = useVoice();

  useEffect(() => {
    // Check for user's saved preference
    const savedPreference = localStorage.getItem('highContrast');
    if (savedPreference) {
      setIsHighContrast(savedPreference === 'true');
      document.documentElement.classList.toggle('high-contrast', savedPreference === 'true');
    }
  }, []);

  const toggleHighContrast = () => {
    setIsHighContrast(prev => {
      const newValue = !prev;
      document.documentElement.classList.toggle('high-contrast', newValue);
      localStorage.setItem('highContrast', String(newValue));
      speak(`High contrast mode ${newValue ? 'enabled' : 'disabled'}`);
      return newValue;
    });
  };

  return (
    <button
      onClick={toggleHighContrast}
      className="p-4 text-lg font-medium rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-colors dark:focus:ring-blue-500/25 aria-pressed:bg-blue-600 aria-pressed:text-white"
      aria-pressed={isHighContrast}
    >
      <svg 
        viewBox="0 0 24 24"
        className="w-6 h-6 inline-block mr-2"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-18a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"
        />
        <path
          fill="currentColor"
          d="M12 18a6 6 0 1 0 0-12v12z"
        />
      </svg>
      High Contrast
      <span className="sr-only">
        {isHighContrast ? '(Currently enabled)' : '(Currently disabled)'}
      </span>
    </button>
  );
}