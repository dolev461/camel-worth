import { useState, useEffect } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { Questionnaire } from './components/Questionnaire';
import { ResultModal } from './components/ResultModal';
import type { UserAnswers, CalculationResult } from './lib/types';
import { calculateCamelWorth } from './lib/calculator';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Initialize theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleUpdateAnswer = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleCalculate = () => {
    const res = calculateCamelWorth(answers);
    setResult(res);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-sans">
      {/* Header */}
      <header className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🐪</span>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white uppercase">
            Camel<span className="text-amber-500">Worth</span>
          </h1>
        </div>
        <ThemeToggle isDark={theme === 'dark'} toggle={toggleTheme} />
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-20">
        
        {/* Intro Text */}
        <div className="text-center py-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
            What is your worth?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            In a world of fluctuating crypto and stocks, only one currency remains stable: 
            <span className="font-bold text-amber-600 dark:text-amber-400"> Camels.</span>
          </p>
          <p className="text-slate-500 dark:text-slate-500">
            Answer the questions below to find out your true value.
          </p>
        </div>

        {/* Questionnaire */}
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Questionnaire 
            answers={answers} 
            onUpdate={handleUpdateAnswer} 
            onSubmit={handleCalculate} 
          />
        </div>
      </main>

      <ResultModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        result={result} 
      />
      
      {/* Footer */}
      <footer className="text-center py-8 text-slate-400 text-sm">
        Built with 🐪 by Opencode. No camels were harmed in the making of this app.
      </footer>
    </div>
  );
}

export default App;
