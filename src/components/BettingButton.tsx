import React, { useState } from 'react';
import { Market } from '../types';

interface BettingButtonProps {
  market: Market;
  onPlaceBet: (prediction: 'yes' | 'no', amount: number) => void;
}

export function BettingButton({ market, onPlaceBet }: BettingButtonProps) {
  const [prediction, setPrediction] = useState<'yes' | 'no' | null>(null);
  const [amount, setAmount] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = () => {
    if (prediction && amount) {
      setShowConfirm(true);
    }
  };

  const confirmBet = () => {
    if (prediction && amount) {
      onPlaceBet(prediction, parseFloat(amount));
      setShowConfirm(false);
      setPrediction(null);
      setAmount('');
    }
  };

  return (
    <div className="bg-surface rounded-lg p-md shadow-card">
      <h3 className="font-bold text-textPrimary mb-md">Place Your Bet</h3>
      
      <div className="grid grid-cols-2 gap-2 mb-md">
        <button
          onClick={() => setPrediction('yes')}
          className={`p-3 rounded-md font-medium transition-base ${
            prediction === 'yes'
              ? 'bg-green-500 text-white'
              : 'bg-green-50 text-green-600 hover:bg-green-100'
          }`}
        >
          Yes {market.odds.yes}%
        </button>
        <button
          onClick={() => setPrediction('no')}
          className={`p-3 rounded-md font-medium transition-base ${
            prediction === 'no'
              ? 'bg-red-500 text-white'
              : 'bg-red-50 text-red-600 hover:bg-red-100'
          }`}
        >
          No {market.odds.no}%
        </button>
      </div>

      <div className="mb-md">
        <label className="block text-sm font-medium text-textSecondary mb-2">
          Amount (USDC)
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!prediction || !amount}
        className="w-full bg-primary text-white font-medium py-3 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-base"
      >
        Place Bet
      </button>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface p-md rounded-lg max-w-sm mx-4">
            <h4 className="font-bold text-textPrimary mb-2">Confirm Bet</h4>
            <p className="text-textSecondary mb-md">
              You're betting ${amount} on "{prediction?.toUpperCase()}" for this market.
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2 px-4 border border-gray-200 rounded-md text-textSecondary hover:bg-gray-50 transition-base"
              >
                Cancel
              </button>
              <button
                onClick={confirmBet}
                className="flex-1 py-2 px-4 bg-primary text-white rounded-md hover:bg-primary/90 transition-base"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}