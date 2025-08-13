import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalyticsChartProps {
  timeframe: string;
}

const mockData = {
  '7d': [
    { date: 'Mon', profit: 10 },
    { date: 'Tue', profit: 25 },
    { date: 'Wed', profit: 15 },
    { date: 'Thu', profit: 35 },
    { date: 'Fri', profit: 45 },
    { date: 'Sat', profit: 30 },
    { date: 'Sun', profit: 55 },
  ],
  '30d': [
    { date: 'Week 1', profit: 50 },
    { date: 'Week 2', profit: 75 },
    { date: 'Week 3', profit: 100 },
    { date: 'Week 4', profit: 125 },
  ],
  '90d': [
    { date: 'Month 1', profit: 150 },
    { date: 'Month 2', profit: 200 },
    { date: 'Month 3', profit: 235 },
  ],
};

export function AnalyticsChart({ timeframe }: AnalyticsChartProps) {
  const data = mockData[timeframe as keyof typeof mockData];

  return (
    <div className="bg-surface rounded-lg p-md shadow-card">
      <h3 className="font-bold text-textPrimary mb-md">Profit Over Time</h3>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 12px hsla(240, 10%, 10%, 0.08)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="profit" 
              stroke="hsl(240, 80%, 50%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(240, 80%, 50%)', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}