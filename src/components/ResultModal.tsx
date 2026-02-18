import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator } from 'lucide-react';
import type { CalculationResult } from '../lib/types';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: CalculationResult | null;
}

export const ResultModal: React.FC<ResultModalProps> = ({ isOpen, onClose, result }) => {
  const [showExplanation, setShowExplanation] = useState(false);

  if (!isOpen || !result) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-amber-500 p-6 text-white flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold">The Verdict</h2>
              <p className="text-amber-100 mt-1">Your worth has been calculated.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-amber-600 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 text-center space-y-6">
            
            {/* Score */}
            <div className="space-y-2">
              <span className="text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Your Value
              </span>
              <div className="text-6xl font-black text-amber-600 dark:text-amber-400 flex items-center justify-center gap-3">
                <span>{result.totalCamels}</span>
                <span className="text-4xl">🐫</span>
              </div>
            </div>

            {/* Roast */}
            <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-xl italic text-slate-700 dark:text-slate-300 border-l-4 border-amber-500">
              "{result.roast}"
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-center pt-4">
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-medium transition-colors text-slate-700 dark:text-slate-200"
              >
                <Calculator size={18} />
                {showExplanation ? 'Hide Math' : 'Explain Calculation'}
              </button>
            </div>

            {/* Explanation Breakdown */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden text-left bg-slate-50 dark:bg-slate-900/50 rounded-xl mt-4"
                >
                  <div className="p-4 space-y-2 text-sm text-slate-600 dark:text-slate-400 font-mono">
                    {result.breakdown.map((line, idx) => (
                      <div key={idx} className="border-b border-slate-200 dark:border-slate-700 pb-1 last:border-0 last:pb-0">
                        • {line}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
