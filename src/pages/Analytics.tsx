import React, { useState } from 'react';
import { AnalyticsChart } from '../components/AnalyticsChart';
import { StatsCard } from '../components/StatsCard';
import { PremiumFeature } from '../components/PremiumFeature';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';

export function Analytics() {
  const [timeframe, setTimeframe] = useState('7d');

  const stats = [
    {
      label: 'Total Profit',
      value: '+$234.50',
      change: '+12.3%',
      positive: true,
      icon: DollarSign
    },
    {
      label: 'Win Rate',
      value: '68%',
      change: '+4.2%',
      positive: true,
      icon: Target
    },
    {
      label: 'Total Bets',
      value: '42',
      change: '+8',
      positive: true,
      icon: TrendingUp
    },
    {
      label: 'Best Category',
      value: 'Crypto',
      change: '78% win',
      positive: true,
      icon: TrendingUp
    }
  ];

  return (
    <div className="space-y-md pb-20">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Analytics</h2>
        <p className="text-textSecondary">Track your prediction performance</p>
      </div>

      <div className="flex space-x-2 mb-md">
        {['7d', '30d', '90d'].map((period) => (
          <button
            key={period}
            onClick={() => setTimeframe(period)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-base ${
              timeframe === period
                ? 'bg-primary text-white'
                : 'bg-surface text-textSecondary hover:text-textPrimary'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-sm">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <PremiumFeature 
        title="Advanced Analytics"
        description="Get detailed performance insights, profit/loss breakdown by category, and AI-powered recommendations."
        price="$2/month"
      />

      <AnalyticsChart timeframe={timeframe} />
    </div>
  );
}