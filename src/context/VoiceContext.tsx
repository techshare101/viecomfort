"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';

interface VoiceContextType {
  speak: (text: string, priority?: 'low' | 'medium' | 'high') => void;
  setSpeechRate: (rate: number) => void;
  toggleVoiceFeedback: () => void;
  isVoiceFeedbackEnabled: boolean;
  currentAnnouncement: string;
}

interface VoiceProviderProps {
  children: React.ReactNode;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export function VoiceProvider({ children }: VoiceProviderProps) {
  const [isEnabled, setIsEnabled] = useState(true);
  const [speechRate, setSpeechRate] = useState(0.9); // Slightly slower default rate
  const [currentAnnouncement, setCurrentAnnouncement] = useState('');
  const [queue, setQueue] = useState<{ text: string; priority: string }[]>([]);

  // Process the announcement queue
  const processQueue = useCallback(() => {
    if (queue.length > 0 && isEnabled) {
      const { text, priority } = queue[0];
      setCurrentAnnouncement(text);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speechRate;

      // Adjust volume based on priority
      switch (priority) {
        case 'high':
          utterance.volume = 1.0;
          break;
        case 'medium':
          utterance.volume = 0.8;
          break;
        case 'low':
          utterance.volume = 0.6;
          break;
      }

      utterance.onend = () => {
        setQueue(prev => prev.slice(1));
        setCurrentAnnouncement('');
        if (queue.length > 1) {
          setTimeout(processQueue, 500); // Small delay between announcements
        }
      };

      window.speechSynthesis.speak(utterance);
    }
  }, [queue, isEnabled, speechRate]);

  // Add announcement to queue
  const speak = useCallback((text: string, priority: 'low' | 'medium' | 'high' = 'medium') => {
    if (!isEnabled) return;

    setQueue(prev => {
      // For high priority, clear queue and speak immediately
      if (priority === 'high') {
        window.speechSynthesis.cancel();
        return [{ text, priority }];
      }

      // For medium priority, add to front but after any high priority items
      if (priority === 'medium') {
        const highPriority = prev.filter(item => item.priority === 'high');
        const rest = prev.filter(item => item.priority !== 'high');
        return [...highPriority, { text, priority }, ...rest];
      }

      // For low priority, add to end
      return [...prev, { text, priority }];
    });

    if (queue.length === 0) {
      processQueue();
    }
  }, [isEnabled, queue, processQueue]);

  const toggleVoiceFeedback = useCallback(() => {
    setIsEnabled(prev => !prev);
    window.speechSynthesis.cancel(); // Cancel any ongoing speech
    const message = !isEnabled ? 'Voice feedback enabled' : 'Voice feedback disabled';
    if (!isEnabled) {
      const utterance = new SpeechSynthesisUtterance(message);
      window.speechSynthesis.speak(utterance);
    }
  }, [isEnabled]);

  const updateSpeechRate = useCallback((rate: number) => {
    setSpeechRate(rate);
    speak('Voice speed updated', 'low');
  }, [speak]);

  const value = {
    speak,
    setSpeechRate: updateSpeechRate,
    toggleVoiceFeedback,
    isVoiceFeedbackEnabled: isEnabled,
    currentAnnouncement,
  };

  return (
    <VoiceContext.Provider value={value}>
      {children}
      {/* Hidden live region for screen readers */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {currentAnnouncement}
      </div>
    </VoiceContext.Provider>
  );
}

export function useVoice() {
  const context = useContext(VoiceContext);
  if (context === undefined) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
}