import React from 'react';
import type { UserAnswers } from '../lib/types';
import { QUESTIONS } from '../lib/data';
import clsx from 'clsx';

interface QuestionnaireProps {
  answers: UserAnswers;
  onUpdate: (id: string, value: any) => void;
  onSubmit: () => void;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ answers, onUpdate, onSubmit }) => {
  return (
    <div className="space-y-8 w-full max-w-2xl mx-auto p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-slate-800 dark:text-white">
        Tell us about yourself...
      </h2>
      
      {QUESTIONS.map((q) => (
        <div key={q.id} className="space-y-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
          <label className="block text-lg font-medium text-slate-700 dark:text-slate-200">
            {q.text}
          </label>
          
          {q.type === 'range' && (
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={q.min}
                max={q.max}
                step={q.step}
                value={answers[q.id] !== undefined ? answers[q.id] : q.min}
                onChange={(e) => onUpdate(q.id, Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-600 accent-amber-500"
              />
              <span className="font-mono text-lg min-w-[3ch] text-right text-amber-600 dark:text-amber-400">
                {answers[q.id] !== undefined ? answers[q.id] : q.min}
              </span>
            </div>
          )}

          {q.type === 'select' && (
            <select
              value={answers[q.id] || ''}
              onChange={(e) => onUpdate(q.id, e.target.value)}
              className="w-full p-3 bg-white dark:bg-slate-600 border border-slate-300 dark:border-slate-500 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none dark:text-white"
            >
              <option value="" disabled>Select an option</option>
              {q.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {q.type === 'boolean' && (
            <div className="flex gap-4">
              <button
                onClick={() => onUpdate(q.id, true)}
                className={clsx(
                  "px-4 py-2 rounded-lg border-2 transition-all font-medium flex-1",
                  answers[q.id] === true
                    ? "bg-amber-100 border-amber-500 text-amber-900 dark:bg-amber-900 dark:text-amber-100"
                    : "bg-white border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-400 hover:border-amber-200"
                )}
              >
                Yes
              </button>
              <button
                onClick={() => onUpdate(q.id, false)}
                className={clsx(
                  "px-4 py-2 rounded-lg border-2 transition-all font-medium flex-1",
                  answers[q.id] === false
                    ? "bg-amber-100 border-amber-500 text-amber-900 dark:bg-amber-900 dark:text-amber-100"
                    : "bg-white border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-400 hover:border-amber-200"
                )}
              >
                No
              </button>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={onSubmit}
        className="w-full mt-8 bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-xl text-xl shadow-lg transform transition hover:scale-[1.02] active:scale-[0.98]"
      >
        Calculate My Worth 🐪
      </button>
    </div>
  );
};
