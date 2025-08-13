import React, { useState, useEffect } from 'react';
import { MarketCard } from '../components/MarketCard';
import { FilterTabs } from '../components/FilterTabs';
import { mockMarkets } from '../data/mockData';
import { Market } from '../types';

export function MarketFeed() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMarkets(mockMarkets);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredMarkets = markets.filter(market => 
    activeFilter === 'all' || market.category === activeFilter
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-10 bg-gray-200 rounded-md animate-pulse" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-md pb-20">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Trending Markets</h2>
        <p className="text-textSecondary">Discover and bet on prediction markets</p>
      </div>
      
      <FilterTabs 
        activeFilter={activeFilter} 
        onFilterChange={setActiveFilter} 
      />
      
      <div className="space-y-sm">
        {filteredMarkets.map((market) => (
          <MarketCard key={market.marketId} market={market} />
        ))}
      </div>
    </div>
  );
}