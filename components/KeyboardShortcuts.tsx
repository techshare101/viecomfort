'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useVoice } from '@/context/VoiceContext';

interface ShortcutAction {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  description: string;
  action: () => void;
}

export default function KeyboardShortcuts() {
  const router = useRouter();
  const { speak, toggleVoice } = useVoice();

  const shortcuts: ShortcutAction[] = [
    {
      key: 'h',
      ctrlKey: true,
      description: 'Go to home page',
      action: () => router.push('/')
    },
    {
      key: 'l',
      ctrlKey: true,
      description: 'Go to login page',
      action: () => router.push('/auth')
    },
    {
      key: 'k',
      ctrlKey: true,
      description: 'Go to dashboard',
      action: () => router.push('/dashboard')
    },
    {
      key: 'm',
      ctrlKey: true,
      description: 'Toggle voice feedback',
      action: toggleVoice
    },
    {
      key: '?',
      ctrlKey: true,
      description: 'Show keyboard shortcuts',
      action: () => {
        const shortcuts = [
          'Control + H: Go to home page',
          'Control + L: Go to login page',
          'Control + K: Go to dashboard',
          'Control + M: Toggle voice feedback',
          'Control + ?: Show this help message'
        ].join('. ');
        
        speak('Keyboard shortcuts: ' + shortcuts);
      }
    }
  ];

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Ignore if user is typing in an input
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    const shortcut = shortcuts.find(
      s =>
        s.key.toLowerCase() === event.key.toLowerCase() &&
        !!s.ctrlKey === event.ctrlKey &&
        !!s.altKey === event.altKey
    );

    if (shortcut) {
      event.preventDefault();
      shortcut.action();
      speak(shortcut.description);
    }
  }, [shortcuts, speak]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Component doesn't render anything visually
  return null;
}