export interface CamelType {
  id: string;
  name: string;
  description: string;
  baseValue: number;
  image: string; // Placeholder or emoji
  color: string;
  type: 'real' | 'fantasy' | 'status';
}

export interface Question {
  id: string;
  text: string;
  type: 'range' | 'boolean' | 'select';
  options?: { value: string; label: string; score: number }[];
  min?: number;
  max?: number;
  step?: number;
  scoreMap?: (value: any) => { score: number; reason: string };
}

export interface UserAnswers {
  [key: string]: any;
}

export interface CamelWorthResult {
  camel: CamelType;
  amount: number;
}

export interface CalculationResult {
  humanScore: number;
  camels: CamelWorthResult[];
  roast: string;
  breakdown: string[];
}
