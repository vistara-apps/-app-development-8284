import React from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Lock } from 'lucide-react';

interface PremiumFeatureProps {
  title: string;
  description: string;
  price: string;
}

export function PremiumFeature({ title, description, price }: PremiumFeatureProps) {
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = React.useState(false);

  const handleUnlock = async () => {
    try {
      setLoading(true);
      await createSession();
      // Feature unlocked
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-md border border-primary/20">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Lock size={16} className="text-primary" />
            <h3 className="font-bold text-textPrimary">{title}</h3>
          </div>
          <p className="text-sm text-textSecondary mb-md">{description}</p>
        </div>
      </div>
      
      <button
        onClick={handleUnlock}
        disabled={loading}
        className="w-full bg-primary text-white font-medium py-2 px-4 rounded-md hover:bg-primary/90 transition-base disabled:opacity-50"
      >
        {loading ? 'Processing...' : `Unlock for ${price}`}
      </button>
    </div>
  );
}