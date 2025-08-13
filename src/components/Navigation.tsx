import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BarChart3, TrendingUp } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-100 shadow-card">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          <Link
            to="/"
            className={`flex flex-col items-center py-2 px-4 rounded-md transition-base ${
              isActive('/') 
                ? 'text-primary bg-primary/10' 
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            <Home size={20} />
            <span className="text-xs mt-1">Markets</span>
          </Link>
          
          <Link
            to="/analytics"
            className={`flex flex-col items-center py-2 px-4 rounded-md transition-base ${
              isActive('/analytics') 
                ? 'text-primary bg-primary/10' 
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            <BarChart3 size={20} />
            <span className="text-xs mt-1">Analytics</span>
          </Link>
          
          <div className="flex flex-col items-center py-2 px-4 rounded-md text-textSecondary">
            <TrendingUp size={20} />
            <span className="text-xs mt-1">Insights</span>
          </div>
        </div>
      </div>
    </nav>
  );
}