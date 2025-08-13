import React from 'react';
import { Sparkles } from 'lucide-react';

interface InsightPromptProps {
  userQuery: string;
  aiResponse: string;
}

export function InsightPrompt({ userQuery, aiResponse }: InsightPromptProps) {
  return (
    <div className="space-y-sm">
      <div className="flex items-start space-x-2">
        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-primary text-xs">Q</span>
        </div>
        <p className="text-sm text-textSecondary">{userQuery}</p>
      </div>
      
      <div className="flex items-start space-x-2">
        <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <Sparkles size={12} className="text-accent" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-textPrimary leading-relaxed">{aiResponse}</p>
        </div>
      </div>
    </div>
  );
}