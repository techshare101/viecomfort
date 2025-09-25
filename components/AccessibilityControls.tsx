"use client";

import { Sun, Moon, Type } from 'lucide-react';
import { useAccessibility } from '../src/context/AccessibilityContext';

export function AccessibilityControls() {
  const { textSize, isHighContrast, setTextSize, toggleHighContrast } = useAccessibility();

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold mb-4">Accessibility Options</h3>
      
      {/* Text Size Controls */}
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center">
            <Type className="w-5 h-5 mr-2" />
            Text Size
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTextSize('base')}
            className={`px-4 py-2 rounded-lg flex-1 ${
              textSize === 'base'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            A
          </button>
          <button
            onClick={() => setTextSize('large')}
            className={`px-4 py-2 rounded-lg flex-1 text-lg ${
              textSize === 'large'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            A
          </button>
          <button
            onClick={() => setTextSize('xl')}
            className={`px-4 py-2 rounded-lg flex-1 text-xl ${
              textSize === 'xl'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            A
          </button>
        </div>
      </div>

      {/* Contrast Mode Toggle */}
      <button
        onClick={toggleHighContrast}
        className={`w-full p-4 rounded-xl shadow-sm flex items-center justify-between ${
          isHighContrast
            ? 'bg-gray-900 text-white'
            : 'bg-white text-gray-900'
        }`}
      >
        <span className="flex items-center">
          {isHighContrast ? (
            <Moon className="w-5 h-5 mr-2" />
          ) : (
            <Sun className="w-5 h-5 mr-2" />
          )}
          {isHighContrast ? 'High Contrast' : 'Normal Contrast'}
        </span>
      </button>

      {/* Help Button */}
      <button 
        className="w-full bg-green-600 text-white p-4 rounded-xl shadow-sm hover:bg-green-700 transition-colors flex items-center justify-center text-lg"
        onClick={() => {
          // You can implement help functionality here
          console.log('Help requested');
        }}
      >
        <span className="mr-2">🤝</span>
        Need Help?
      </button>
    </div>
  );
}