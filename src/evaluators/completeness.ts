import { evaluateWithJudge } from '../judge';

/**
 * Completeness: чи охопила відповідь усі частини запитання.
 * Відрізняється від Relevancy: відповідь може бути релевантною, але неповною.
 * @param question Багатокомпонентне запитання.
 * @param answer Відповідь моделі.
 * @returns Оцінка Judge, поріг 0.85.
 */
export async function evaluateCompleteness(question: string, answer: string) {
  return evaluateWithJudge(`Split the question into explicit subquestions.
Score the fraction adequately answered. Score 1 when all are answered,
0 when none. Do not reward invented details.`, { question, answer }, 0.85);
}
