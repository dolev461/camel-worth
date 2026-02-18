import React from 'react';
import type { CamelType } from '../lib/types';
import clsx from 'clsx';

interface CamelCardProps {
  camel: CamelType;
  isSelected: boolean;
  onSelect: (camel: CamelType) => void;
}

export const CamelCard: React.FC<CamelCardProps> = ({ camel, isSelected, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(camel)}
      className={clsx(
        "cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 h-full flex flex-col",
        isSelected 
          ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg ring-2 ring-amber-300" 
          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-300"
      )}
    >
      <div className="text-4xl mb-2">{camel.image}</div>
      <h3 className="font-bold text-lg">{camel.name}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 flex-grow">{camel.description}</p>
      <div className="mt-2 text-xs font-mono text-amber-600 dark:text-amber-400">
        Base Value: {camel.baseValue}
      </div>
    </div>
  );
};
