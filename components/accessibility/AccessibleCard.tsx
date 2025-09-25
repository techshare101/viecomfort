"use client";

import { LucideIcon } from "lucide-react";

interface AccessibleCardProps {
  id: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  status?: {
    label: string;
    state: "success" | "warning" | "error" | "info";
  };
  action?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "danger" | "success";
  };
  onKeyDown?: (e: React.KeyboardEvent) => void;
  className?: string;
  children?: React.ReactNode;
}

export function AccessibleCard({
  id,
  title,
  description,
  icon: Icon,
  iconColor = "text-blue-600",
  status,
  action,
  onKeyDown,
  className = "",
  children,
}: AccessibleCardProps) {
  const getStatusColors = (state: string) => {
    switch (state) {
      case "success":
        return "bg-green-100 text-green-700";
      case "warning":
        return "bg-yellow-100 text-yellow-700";
      case "error":
        return "bg-red-100 text-red-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  const getActionColors = (variant = "primary") => {
    switch (variant) {
      case "danger":
        return "bg-red-600 hover:bg-red-700 focus:ring-red-500";
      case "success":
        return "bg-green-600 hover:bg-green-700 focus:ring-green-500";
      case "secondary":
        return "bg-gray-600 hover:bg-gray-700 focus:ring-gray-500";
      default:
        return "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500";
    }
  };

  return (
    <section
      aria-labelledby={id}
      className={`bg-white p-6 rounded-xl shadow-md ${className}`}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="region"
      suppressHydrationWarning
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {Icon && (
            <div className={`${iconColor} p-2 rounded-lg bg-opacity-10 bg-current`}>
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
          )}
          <h2 id={id} className="text-xl font-semibold">
            {title}
          </h2>
        </div>

        {status && (
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColors(
              status.state
            )}`}
            role="status"
          >
            {status.label}
          </span>
        )}
      </div>

      {description && (
        <p className="text-gray-600 text-lg mb-4">{description}</p>
      )}

      {children}

      {action && (
        <button
          onClick={action.onClick}
          className={`w-full min-h-[44px] text-white px-6 py-3 rounded-xl transition-colors text-lg flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-offset-2 ${getActionColors(
            action.variant
          )}`}
        >
          {action.label}
        </button>
      )}
    </section>
  );
}