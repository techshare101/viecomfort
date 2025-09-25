"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface VoiceContextType {
  speak: (text: string, priority?: 'high' | 'low') => void;
  isVoiceFeedbackEnabled: boolean;
  toggleVoiceFeedback: () => void;
  setSpeechRate: (rate: number) => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [isVoiceFeedbackEnabled, setIsVoiceFeedbackEnabled] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);
  const [speechQueue, setSpeechQueue] = useState<{ text: string; priority: 'high' | 'low' }[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = (text: string, priority: 'high' | 'low' = 'low') => {
    if (!isVoiceFeedbackEnabled) return;

    setSpeechQueue(queue => {
      // If priority is high, add to front of queue
      if (priority === 'high') {
        return [{ text, priority }, ...queue];
      }
      // Otherwise add to end
      return [...queue, { text, priority }];
    });
  };

  useEffect(() => {
    if (!window.speechSynthesis) return;

    const processQueue = () => {
      if (speechQueue.length === 0 || isSpeaking) return;

      const { text } = speechQueue[0];
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speechRate;

      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeechQueue(queue => queue.slice(1));
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeechQueue(queue => queue.slice(1));
      };

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    };

    processQueue();
  }, [speechQueue, isSpeaking, speechRate]);

  const toggleVoiceFeedback = () => {
    setIsVoiceFeedbackEnabled(prev => !prev);
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeechQueue([]);
    setIsSpeaking(false);
  };

  // Load user preference from localStorage on mount
  useEffect(() => {
    const storedPreference = localStorage.getItem('voiceFeedbackEnabled');
    if (storedPreference !== null) {
      setIsVoiceFeedbackEnabled(storedPreference === 'true');
    }
  }, []);

  // Save preference to localStorage when changed
  useEffect(() => {
    localStorage.setItem('voiceFeedbackEnabled', isVoiceFeedbackEnabled.toString());
  }, [isVoiceFeedbackEnabled]);

  const value = {
    speak,
    isVoiceFeedbackEnabled,
    toggleVoiceFeedback,
    setSpeechRate,
  };

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>;
}

export function useVoice() {
  const context = useContext(VoiceContext);
  if (context === undefined) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
}