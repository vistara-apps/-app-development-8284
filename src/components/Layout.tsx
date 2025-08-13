import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Navigation } from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-xl mx-auto px-4 py-md flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold text-textPrimary">PredictBase</h1>
          </div>
          <ConnectButton />
        </div>
      </header>
      
      <main className="max-w-xl mx-auto px-4 py-md">
        {children}
      </main>
      
      <Navigation />
    </div>
  );
}