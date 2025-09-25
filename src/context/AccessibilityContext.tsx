"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilityContextType {
  textSize: 'base' | 'large' | 'xl';
  isHighContrast: boolean;
  setTextSize: (size: 'base' | 'large' | 'xl') => void;
  toggleHighContrast: () => void;
  speak: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [textSize, setTextSize] = useState<'base' | 'large' | 'xl'>('base');
  const [isHighContrast, setIsHighContrast] = useState(false);

  // Load preferences from localStorage
  useEffect(() => {
    const savedTextSize = localStorage.getItem('textSize');
    const savedContrast = localStorage.getItem('highContrast');

    if (savedTextSize) {
      setTextSize(savedTextSize as 'base' | 'large' | 'xl');
    }
    if (savedContrast) {
      setIsHighContrast(savedContrast === 'true');
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('textSize', textSize);
    localStorage.setItem('highContrast', String(isHighContrast));

    // Apply text size to body
    document.body.classList.remove('text-base', 'text-lg', 'text-xl');
    document.body.classList.add(`text-${textSize}`);

    // Apply contrast mode
    if (isHighContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [textSize, isHighContrast]);

  const toggleHighContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AccessibilityContext.Provider 
      value={{ 
        textSize, 
        isHighContrast, 
        setTextSize, 
        toggleHighContrast,
        speak 
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}