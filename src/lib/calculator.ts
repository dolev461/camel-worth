import type { CamelType, UserAnswers } from './types';
import { QUESTIONS } from './data';

export function calculateCamelWorth(answers: UserAnswers, camelType: CamelType): { totalCamels: number, roast: string, breakdown: string[] } {
  let baseScore = camelType.baseValue;
  let breakdown = [`Base value for ${camelType.name}: ${baseScore}`];
  let roast = "Not bad, but you could do better.";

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

    if (camelType.type === 'fantasy' && q.id === 'coding' && answer === 'vim') {
      score *= 2;
      reason += ' (Doubled for Cyber compatibility)';
    }

    baseScore += score;
    // Only add to breakdown if there was a change or a selection
    if (reason) {
        breakdown.push(`${q.text}: ${reason}`);
    }
  });

  if (baseScore < 1) baseScore = 1;

  if (baseScore > 80) roast = "You are practically royalty. Or maybe just lying.";
  else if (baseScore > 50) roast = "Respectable. A solid investment.";
  else if (baseScore > 20) roast = "Average. Like unbuttered toast.";
  else roast = "Honestly, I'd trade you for a half-eaten sandwich.";

  if (answers['pizza'] === true) {
    roast += " Also, we need to talk about that pineapple pizza thing.";
  }

  return { totalCamels: baseScore, roast, breakdown };
}
