import { Market } from '../types';

export const mockMarkets: Market[] = [
  {
    marketId: '1',
    provider: 'polymarket',
    title: 'Bitcoin to reach $100,000 by end of 2024?',
    description: 'Will Bitcoin (BTC) reach or exceed $100,000 USD by December 31st, 2024?',
    category: 'crypto',
    startDate: '2024-01-01',
    endDate: 'Dec 31',
    volume: '$2.1M',
    odds: { yes: 67, no: 33 }
  },
  {
    marketId: '2',
    provider: 'kalshi',
    title: 'Will the Fed cut rates in March 2024?',
    description: 'Federal Reserve to reduce interest rates at their March 2024 meeting.',
    category: 'politics',
    startDate: '2024-02-01',
    endDate: 'Mar 20',
    volume: '$850K',
    odds: { yes: 43, no: 57 }
  },
  {
    marketId: '3',
    provider: 'polymarket',
    title: 'Chiefs to win Super Bowl 2024?',
    description: 'Kansas City Chiefs to win Super Bowl LVIII championship.',
    category: 'sports',
    startDate: '2024-01-15',
    endDate: 'Feb 11',
    volume: '$3.2M',
    odds: { yes: 52, no: 48 }
  },
  {
    marketId: '4',
    provider: 'other',
    title: 'Apple to announce AR glasses in 2024?',
    description: 'Apple Inc. to officially announce augmented reality glasses product in 2024.',
    category: 'tech',
    startDate: '2024-01-01',
    endDate: 'Dec 31',
    volume: '$1.4M',
    odds: { yes: 38, no: 62 }
  },
  {
    marketId: '5',
    provider: 'polymarket',
    title: 'Ethereum 2.0 upgrade completion by Q2 2024?',
    description: 'Full Ethereum 2.0 transition and upgrade to be completed by June 30, 2024.',
    category: 'crypto',
    startDate: '2024-01-01',
    endDate: 'Jun 30',
    volume: '$1.8M',
    odds: { yes: 71, no: 29 }
  }
];