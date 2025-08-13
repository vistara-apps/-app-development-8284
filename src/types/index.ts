export interface User {
  userId: string;
  farcasterId?: string;
  baseWalletAddress?: string;
  preferences: {
    categories: string[];
    notifications: boolean;
  };
  analyticsData: {
    totalBets: number;
    winRate: number;
    totalProfit: number;
  };
}

export interface Market {
  marketId: string;
  provider: 'polymarket' | 'kalshi' | 'other';
  title: string;
  description: string;
  category: 'crypto' | 'politics' | 'sports' | 'tech' | 'other';
  startDate: string;
  endDate: string;
  outcome?: 'yes' | 'no' | null;
  volume: string;
  odds: {
    yes: number;
    no: number;
  };
}

export interface Bet {
  betId: string;
  userId: string;
  marketId: string;
  prediction: 'yes' | 'no';
  amount: number;
  outcome?: 'win' | 'loss' | 'pending';
  timestamp: string;
}

export interface Insight {
  insightId: string;
  marketId: string;
  type: 'sentiment' | 'trend' | 'analysis';
  content: string;
  source: 'ai' | 'social' | 'expert';
  timestamp: string;
  confidence: number;
}