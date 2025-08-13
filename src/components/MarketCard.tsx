import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Market } from '../types';

interface MarketCardProps {
  market: Market;
  variant?: 'default' | 'compact';
}

export function MarketCard({ market, variant = 'default' }: MarketCardProps) {
  const isPositive = market.odds.yes > 50;
  
  return (
    <Link to={`/market/${market.marketId}`}>
      <div className="bg-surface rounded-lg p-md shadow-card hover:shadow-lg transition-base cursor-pointer">
        <div className="flex items-center justify-between mb-sm">
          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-sm">
            {market.category}
          </span>
          <div className="flex items-center space-x-1">
            {isPositive ? (
              <TrendingUp size={14} className="text-green-500" />
            ) : (
              <TrendingDown size={14} className="text-red-500" />
            )}
            <span className="text-xs text-textSecondary">{market.volume}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-textPrimary mb-2 line-clamp-2">{market.title}</h3>
        
        {variant === 'default' && (
          <p className="text-sm text-textSecondary mb-sm line-clamp-2">{market.description}</p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex space-x-4">
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{market.odds.yes}%</div>
              <div className="text-xs text-textSecondary">Yes</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-600">{market.odds.no}%</div>
              <div className="text-xs text-textSecondary">No</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-xs text-textSecondary">Ends</div>
            <div className="text-sm font-medium text-textPrimary">{market.endDate}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}