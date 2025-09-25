"use client";

import { AlertTriangle, Phone, RefreshCw } from 'lucide-react';

interface ErrorDialogProps {
  title: string;
  message: string;
  onRetry?: () => void;
  onClose: () => void;
}

export function ErrorDialog({ title, message, onRetry, onClose }: ErrorDialogProps) {
  const supportPhone = "1-800-VIE-HELP"; // Replace with actual support number

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl">
        <div className="flex items-center space-x-3 text-red-600 mb-4">
          <AlertTriangle className="w-8 h-8" />
          <h2 className="text-2xl font-semibold">{title}</h2>
        </div>

        <p className="text-lg text-gray-700 mb-6">{message}</p>

        <div className="space-y-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              <span className="text-lg">Try Again</span>
            </button>
          )}

          <button
            onClick={() => {
              window.location.href = `tel:${supportPhone}`;
            }}
            className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-lg">Call Support</span>
          </button>

          <button
            onClick={onClose}
            className="w-full text-lg text-gray-600 p-4 hover:underline"
          >
            Close This Message
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Support available 24/7 at{' '}
            <a
              href={`tel:${supportPhone}`}
              className="text-blue-600 hover:underline"
            >
              {supportPhone}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}