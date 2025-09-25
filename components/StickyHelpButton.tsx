"use client";

import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { useAccessibility } from '../src/context/AccessibilityContext';

export function StickyHelpButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { speak } = useAccessibility();

  const helpOptions = [
    {
      title: "Talk to Support",
      description: "Get help from our tech team",
      action: () => window.location.href = "/support",
    },
    {
      title: "Read Instructions",
      description: "Have the page read aloud",
      action: () => {
        const mainContent = document.querySelector('main');
        if (mainContent) {
          speak(mainContent.textContent || '');
        }
      },
    },
    {
      title: "Quick Tutorial",
      description: "Learn how to use this page",
      action: () => console.log("Show tutorial"),
    },
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Help Menu */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2`}>
        {isOpen && (
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-2 w-72">
            <h3 className="text-xl font-semibold mb-4">How can we help?</h3>
            <div className="space-y-2">
              {helpOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsOpen(false);
                    option.action();
                  }}
                  className="w-full p-3 text-left rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="text-lg font-medium">{option.title}</div>
                  <div className="text-gray-600">{option.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Main Help Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <HelpCircle className="w-6 h-6" />
          <span className={isOpen ? 'hidden' : 'block'}>Need Help?</span>
        </button>
      </div>
    </>
  );
}