import { AlertTriangle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function ErrorMessage({ message, action }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
      <div className="flex items-start">
        <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mr-4" />
        <div>
          <p className="text-xl text-red-700">{message}</p>
          {action && (
            <button
              onClick={action.onClick}
              className="mt-4 bg-red-100 text-red-700 px-6 py-3 rounded-lg hover:bg-red-200 transition-colors text-lg font-medium"
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}