import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Calendar } from 'lucide-react';
import { BettingButton } from '../components/BettingButton';
import { InsightPrompt } from '../components/InsightPrompt';
import { mockMarkets } from '../data/mockData';

export function MarketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showInsight, setShowInsight] = useState(false);
  
  const market = mockMarkets.find(m => m.marketId === id);
  
  if (!market) {
    return <div>Market not found</div>;
  }

  return (
    <div className="space-y-md pb-20">
      <div className="flex items-center space-x-2 mb-md">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-md hover:bg-gray-100 transition-fast"
        >
          <ArrowLeft size={20} />
        </button>
        <span className="text-sm text-textSecondary">Back</span>
      </div>

      <div className="bg-surface rounded-lg p-md shadow-card">
        <div className="flex items-center justify-between mb-sm">
          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-sm">
            {market.category}
          </span>
          <span className="text-xs text-textSecondary">{market.endDate}</span>
        </div>
        
        <h1 className="text-xl font-bold text-textPrimary mb-sm">{market.title}</h1>
        <p className="text-textSecondary mb-md">{market.description}</p>
        
        <div className="grid grid-cols-3 gap-4 mb-md">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <DollarSign size={16} className="text-textSecondary" />
            </div>
            <div className="text-lg font-bold text-textPrimary">{market.volume}</div>
            <div className="text-xs text-textSecondary">Volume</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users size={16} className="text-textSecondary" />
            </div>
            <div className="text-lg font-bold text-textPrimary">2.1k</div>
            <div className="text-xs text-textSecondary">Traders</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Calendar size={16} className="text-textSecondary" />
            </div>
            <div className="text-lg font-bold text-textPrimary">5d</div>
            <div className="text-xs text-textSecondary">Remaining</div>
          </div>
        </div>
      </div>

      <BettingButton 
        market={market}
        onPlaceBet={(prediction, amount) => {
          console.log('Placing bet:', prediction, amount);
        }}
      />

      <div className="bg-surface rounded-lg p-md shadow-card">
        <div className="flex items-center justify-between mb-sm">
          <h3 className="font-bold text-textPrimary">AI Market Insight</h3>
          <button
            onClick={() => setShowInsight(!showInsight)}
            className="text-primary text-sm font-medium hover:underline"
          >
            {showInsight ? 'Hide' : 'Get Insight ($0.50)'}
          </button>
        </div>
        
        {showInsight && (
          <InsightPrompt 
            userQuery="What factors should I consider for this market?"
            aiResponse="Based on recent trends and sentiment analysis, this market shows strong momentum. Key factors to consider include: 1) Recent regulatory developments favor the 'Yes' outcome, 2) Social sentiment is 67% positive, 3) Historical similar events had a 73% success rate. Recommended position: Moderate confidence in 'Yes' with 15-20% of portfolio allocation."
          />
        )}
      </div>
    </div>
  );
}

function DollarSign({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="1" x2="12" y2="23"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>
  );
}