"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { transitions } from '@/utils/transitions';

interface DashboardCardProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  iconColor?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'danger' | 'success';
    icon?: LucideIcon;
  };
  status?: {
    label: string;
    state: 'success' | 'warning' | 'error' | 'info';
  };
  className?: string;
}

export function DashboardCard({
  title,
  description,
  icon: Icon,
  iconColor = 'text-blue-600',
  action,
  status,
  className = '',
}: DashboardCardProps) {
  const getStatusColors = (state: string) => {
    switch (state) {
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700';
      case 'error':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  const getActionColors = (variant: string = 'primary') => {
    switch (variant) {
      case 'danger':
        return 'bg-red-600 hover:bg-red-700 focus:ring-red-500';
      case 'success':
        return 'bg-green-600 hover:bg-green-700 focus:ring-green-500';
      default:
        return 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500';
    }
  };

  return (
    <motion.div
      variants={transitions.variants.fadeIn}
      initial="initial"
      animate="animate"
      className={`bg-white p-6 rounded-2xl shadow-md ${className}`}
      role="region"
      aria-labelledby={`card-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`${iconColor} p-2 rounded-lg bg-opacity-10 bg-current`}>
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 
            id={`card-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
            className="text-xl font-semibold"
          >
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

      {action && (
        <button
          onClick={action.onClick}
          className={`w-full min-h-[44px] text-white px-6 py-3 rounded-xl transition-colors text-lg flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-offset-2 ${getActionColors(
            action.variant
          )}`}
          aria-label={action.label}
        >
          {action.icon && <action.icon className="w-5 h-5" aria-hidden="true" />}
          <span>{action.label}</span>
        </button>
      )}
    </motion.div>
  );
}