import type { CamelType, Question } from './types';

export const CAMEL_TYPES: CamelType[] = [
  {
    id: 'dromedary',
    name: 'Dromedary',
    description: 'Classic one-hump camel. Reliable, sturdy.',
    baseValue: 10,
    image: '🐪',
    color: 'bg-orange-100 dark:bg-orange-900',
    type: 'real'
  },
  {
    id: 'bactrian',
    name: 'Bactrian',
    description: 'Two humps means twice the fun (and storage).',
    baseValue: 20,
    image: '🐫',
    color: 'bg-amber-100 dark:bg-amber-900',
    type: 'real'
  },
  {
    id: 'cyber',
    name: 'Cyber Camel',
    description: 'Neon-lit, crypto-fueled beast of the future.',
    baseValue: 42,
    image: '🤖',
    color: 'bg-cyan-100 dark:bg-cyan-900 border-cyan-400',
    type: 'fantasy'
  },
  {
    id: 'rainbow',
    name: 'Rainbow Camel',
    description: 'Magical creature that eats Skittles.',
    baseValue: 50,
    image: '🌈',
    color: 'bg-pink-100 dark:bg-pink-900 border-pink-400',
    type: 'fantasy'
  },
  {
    id: 'royal',
    name: 'Royal Camel',
    description: 'Gold-plated hooves. Only for the elite.',
    baseValue: 100,
    image: '👑',
    color: 'bg-yellow-100 dark:bg-yellow-900 border-yellow-400',
    type: 'status'
  },
  {
    id: 'peasant',
    name: 'Peasant Camel',
    description: 'Slightly mangy, but has a great personality.',
    baseValue: 5,
    image: '💩',
    color: 'bg-stone-100 dark:bg-stone-800',
    type: 'status'
  }
];

export const QUESTIONS: Question[] = [
  {
    id: 'age',
    text: 'How ancient are you?',
    type: 'range',
    min: 18,
    max: 99,
    step: 1,
    scoreMap: (val: number) => {
      if (val < 25) return { score: 10, reason: 'Young and full of potential (+10)' };
      if (val < 40) return { score: 5, reason: 'Prime camel-riding age (+5)' };
      return { score: -2, reason: 'Vintage model (-2)' };
    }
  },
  {
    id: 'height',
    text: 'Height in cm (taller = more camel per person)',
    type: 'range',
    min: 140,
    max: 220,
    step: 1,
    scoreMap: (val: number) => {
      if (val > 180) return { score: 8, reason: 'Good reach for feeding camels (+8)' };
      return { score: 2, reason: 'Compact and efficient (+2)' };
    }
  },
  {
    id: 'coding',
    text: 'Coding Ability',
    type: 'select',
    options: [
      { value: 'none', label: 'What is code?', score: -5 },
      { value: 'html', label: 'I know HTML', score: 2 },
      { value: 'react', label: 'React Wizard', score: 15 },
      { value: 'vim', label: 'Vim User (Scary)', score: 20 }
    ]
  },
  {
    id: 'pizza',
    text: 'Does pineapple belong on pizza?',
    type: 'boolean',
    scoreMap: (val: boolean) => {
      return val 
        ? { score: -15, reason: 'Pineapple crime (-15)' } 
        : { score: 5, reason: 'Respecting Italian traditions (+5)' };
    }
  },
  {
    id: 'tabs',
    text: 'How many browser tabs are open right now?',
    type: 'range',
    min: 1,
    max: 100,
    step: 1,
    scoreMap: (val: number) => {
      if (val < 10) return { score: 5, reason: 'Organized mind (+5)' };
      if (val < 50) return { score: 0, reason: 'Standard chaos (0)' };
      return { score: 10, reason: 'Genius level multitasking (+10)' };
    }
  }
];
