"use client";

import { Mic, MicOff, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface VoiceInputProps {
  onTextCapture: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export function VoiceInput({ onTextCapture, placeholder = "Click the microphone to start speaking...", className = "" }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Browser compatibility check
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const transcript = event.results[current][0].transcript;
          setTranscript(transcript);
          onTextCapture(transcript);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        setRecognition(recognition);
      }
    }
  }, [onTextCapture]);

  const toggleListening = () => {
    if (!recognition) {
      alert("Speech recognition is not supported in your browser. Please try using a modern browser like Chrome.");
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      setTranscript("");
      recognition.start();
      setIsListening(true);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center gap-2 p-4 bg-white rounded-xl border border-gray-200">
        <textarea
          value={transcript}
          onChange={(e) => {
            setTranscript(e.target.value);
            onTextCapture(e.target.value);
          }}
          placeholder={placeholder}
          className="flex-1 resize-none focus:outline-none text-lg min-h-[100px]"
        />
        <button
          onClick={toggleListening}
          className={`p-3 rounded-lg transition-colors ${
            isListening 
              ? 'bg-red-100 text-red-600 hover:bg-red-200' 
              : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
          }`}
        >
          {isListening ? (
            <div className="relative">
              <MicOff className="w-6 h-6" />
              <div className="absolute -top-1 -right-1 w-3 h-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </div>
            </div>
          ) : (
            <Mic className="w-6 h-6" />
          )}
        </button>
      </div>
      {isListening && (
        <div className="absolute inset-x-0 -bottom-8 text-center text-sm text-blue-600">
          Listening... Speak clearly into your microphone
        </div>
      )}
    </div>
  );
}