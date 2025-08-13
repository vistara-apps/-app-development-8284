import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
}

export function StatsCard({ label, value, change, positive, icon: Icon }: StatsCardProps) {
  return (
    <div className="bg-surface rounded-lg p-sm shadow-card">
      <div className="flex items-center justify-between mb-2">
        <Icon size={16} className="text-textSecondary" />
        <span className={`text-xs font-medium ${
          positive ? 'text-green-600' : 'text-red-600'
        }`}>
          {change}
        </span>
      </div>
      <div className="text-lg font-bold text-textPrimary">{value}</div>
      <div className="text-xs text-textSecondary">{label}</div>
    </div>
  );
}