import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  message: string;
  subMessage?: string;
}

export function SuccessMessage({ message, subMessage }: SuccessMessageProps) {
  return (
    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
      <div className="flex items-start">
        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mr-4" />
        <div>
          <p className="text-xl text-green-700 font-medium">{message}</p>
          {subMessage && (
            <p className="mt-2 text-lg text-green-600">{subMessage}</p>
          )}
        </div>
      </div>
    </div>
  );
}