import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Info } from 'lucide-react';
import type { CalculationResult } from '../lib/types';
import clsx from 'clsx';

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
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-amber-500 p-6 text-white flex justify-between items-start sticky top-0 z-10">
            <div>
              <h2 className="text-3xl font-bold">Your Net Worth</h2>
              <p className="text-amber-100 mt-1">Calculated in stable camel currency.</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-amber-600 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-8">

            {/* Human Score Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium">
                <Info size={16} />
                <span>Base Human Score: {result.humanScore}</span>
              </div>
            </div>

            {/* Camel Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {result.camels.map((item) => (
                <div
                  key={item.camel.id}
                  className={clsx(
                    "p-4 rounded-xl border-2 flex items-center gap-4 transition-transform hover:scale-105",
                    item.camel.color,
                    item.camel.type === 'fantasy' ? 'border-dashed' : 'border-transparent'
                  )}
                >
                  <div className="text-4xl">{item.camel.image}</div>
                  <div>
                    <div className="text-3xl font-black text-slate-800 dark:text-slate-100">
                      {Math.floor(item.amount)}
                    </div>
                    <div className="text-sm font-bold uppercase tracking-wide opacity-70 text-slate-700 dark:text-slate-300">
                      {item.camel.name}s
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Roast */}
            <div className="bg-slate-100 dark:bg-slate-700/50 p-6 rounded-xl italic text-slate-700 dark:text-slate-300 border-l-4 border-amber-500 text-center text-lg">
              "{result.roast}"
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-medium transition-colors text-slate-700 dark:text-slate-200"
              >
                <Calculator size={18} />
                {showExplanation ? 'Hide Calculation Log' : 'View Calculation Log'}
              </button>
            </div>

            {/* Explanation Breakdown */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden text-left bg-slate-50 dark:bg-slate-900/50 rounded-xl"
                >
                  <div className="p-4 space-y-2 text-sm text-slate-600 dark:text-slate-400 font-mono border-2 border-slate-100 dark:border-slate-800 rounded-xl">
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
