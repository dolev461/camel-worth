import type { UserAnswers, CalculationResult } from './types';
import { QUESTIONS, CAMEL_TYPES } from './data';

export function calculateCamelWorth(answers: UserAnswers): CalculationResult {
  let humanScore = 50; // Starting base value for a human
  const breakdown: string[] = [`Base human worth: ${humanScore}`];
  let roast = "Not bad, but you could do better.";

  // Calculate raw human score
  QUESTIONS.forEach(q => {
    const answer = answers[q.id];
    let score = 0;
    let reason = '';

    if (q.scoreMap) {
      const res = q.scoreMap(answer);
      score = res.score;
      reason = res.reason;
    } else if (q.options) {
      const option = q.options.find(o => o.value === answer);
      if (option) {
        score = option.score;
        reason = `Selected ${option.label} (${score})`;
      }
    }

    // Accumulate score
    humanScore += score;
    if (reason) {
        breakdown.push(`${q.text}: ${reason}`);
    }
  });

  if (humanScore < 0) humanScore = 0;

  // Determine roast based on raw score
  if (humanScore > 90) roast = "You are practically royalty. Or maybe just lying.";
  else if (humanScore > 70) roast = "Respectable. A solid investment.";
  else if (humanScore > 40) roast = "Average. Like unbuttered toast.";
  else roast = "Honestly, I'd trade you for a half-eaten sandwich.";

  if (answers['pizza'] === true) {
    roast += " Also, we need to talk about that pineapple pizza thing.";
  }

  // Calculate worth in different camel currencies
  const camels = CAMEL_TYPES.map(camel => {
    let typeMultiplier = 1;
    
    // Special multipliers based on type
    if (camel.type === 'fantasy' && answers['coding'] === 'vim') {
      typeMultiplier = 1.5; // Fantasy camels value Vim users more
    }
    
    // Calculate amount: (HumanScore * Multiplier) / CamelValue
    // We multiply HumanScore by 10 to make the "currency" feel more substantial
    const adjustedHumanValue = humanScore * 10;
    const amount = Number(((adjustedHumanValue * typeMultiplier) / camel.baseValue).toFixed(1));
    
    return {
      camel,
      amount
    };
  });

  return { humanScore, camels, roast, breakdown };
}
